from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sympy as sp
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TutorRequest(BaseModel):
    question: str

class GradeRequest(BaseModel):
    student_answer: str
    correct_answer: str

@app.get("/")
def home():
    return {"status": "Physics Math Tutor backend is running"}

@app.post("/grade")
def grade(req: GradeRequest):
    try:
        student = sp.sympify(req.student_answer)
        correct = sp.sympify(req.correct_answer)
        is_correct = sp.simplify(student - correct) == 0
        return {"correct": bool(is_correct)}
    except Exception as e:
        return {"correct": False, "error": str(e)}

@app.post("/tutor")
def tutor(req: TutorRequest):
    prompt = f'''
You are a concise math tutor.

Answer in exactly 3 short sentences.
Do not include thinking.
Do not include reasoning logs.
Give only one hint or next step.

Question:
{req.question}
'''

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "gemma3:4b",
            "prompt": prompt,
            "stream": False,
            "options": {
                "num_predict": 120,
                "temperature": 0.1
            }
        },
        timeout=120
    )

    answer = response.json()["response"]
    answer = answer.replace("<think>", "").replace("</think>", "").strip()

    sentences = answer.split(".")
    answer = ".".join(sentences[:3]).strip()

    if answer and not answer.endswith("."):
        answer += "."

    return {"response": answer}
