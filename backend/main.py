from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sympy as sp
import requests

from sympy.parsing.sympy_parser import (
    parse_expr,
    standard_transformations,
    implicit_multiplication_application,
    convert_xor,
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3010",
        "https://theradiumroom.rxnmedia.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

transformations = standard_transformations + (
    implicit_multiplication_application,
    convert_xor,
)

def clean_math_input(value: str) -> str:
    value = value.strip()

    replacements = {
        "²": "^2",
        "³": "^3",
        "⁴": "^4",
        "⁵": "^5",
        "⁶": "^6",
        "⁷": "^7",
        "⁸": "^8",
        "⁹": "^9",
        "−": "-",
        "–": "-",
        "—": "-",
        "×": "*",
        "÷": "/",
    }

    for old, new in replacements.items():
        value = value.replace(old, new)

    return value

def parse_math(value: str):
    cleaned = clean_math_input(value)

    return parse_expr(
        cleaned,
        transformations=transformations,
        evaluate=True,
    )

class TutorRequest(BaseModel):
    question: str

class GradeRequest(BaseModel):
    student_answer: str
    correct_answer: str

@app.get("/")
def home():
    return {"status": "The Radium Room backend is running"}

@app.post("/grade")
def grade(req: GradeRequest):
    try:
        student = parse_math(req.student_answer)
        correct = parse_math(req.correct_answer)

        is_correct = sp.simplify(student - correct) == 0

        return {
            "correct": bool(is_correct),
            "student_simplified": str(sp.simplify(student)),
            "correct_simplified": str(sp.simplify(correct)),
        }

    except Exception as e:
        return {
            "correct": False,
            "error": str(e),
        }

@app.post("/tutor")
def tutor(req: TutorRequest):
    prompt = f'''
You are a concise math tutor for The Radium Room.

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
            "model": "gemma3:1b",
            "prompt": prompt,
            "stream": False,
            "options": {
                "num_predict": 80,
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