import sympy as sp
import random
import json
import re

x = sp.Symbol('x')
questions = []

def format_math(expr_str):
    # Basic cleanup of sympy string output
    s = str(expr_str)
    s = s.replace('**', '^')
    s = s.replace('*x', 'x')
    s = s.replace('x*', 'x')
    return s

def add_q(q_str, ans):
    try:
        ans_eval = float(ans)
        if ans_eval.is_integer():
            questions.append({"q": q_str, "a": str(int(ans_eval))})
    except:
        pass

for _ in range(50):
    a = random.randint(-5, 5)
    b = random.randint(-5, 5)
    c = random.randint(-5, 5)
    d = random.randint(-5, 5)
    k = random.randint(1, 4)
    expr = a*x**3 + b*x**2 + c*x + d
    ans = sp.integrate(expr, (x, 0, k))
    if ans.is_Integer:
        q_str = f"Evaluate the definite integral from 0 to {k} of ({format_math(expr)}) dx. (Enter just the integer)"
        add_q(q_str, ans)

for _ in range(50):
    a = random.randint(-5, 5)
    b = random.randint(-5, 5)
    c = random.randint(-5, 5)
    k = random.randint(-3, 3)
    expr = a*x**4 + b*x**3 + c*x**2
    deriv = sp.diff(expr, x)
    ans = deriv.subs(x, k)
    if ans.is_Integer:
        q_str = f"Let f(x) = {format_math(expr)}. Find f'({k})."
        add_q(q_str, ans)

for _ in range(50):
    a = random.randint(-10, 10)
    b = random.randint(-10, 10)
    expr = a*sp.sin(x) + b*sp.cos(x)
    ans = sp.integrate(expr, (x, 0, sp.pi/2))
    if ans.is_Integer:
        q_str = f"Evaluate the definite integral from 0 to pi/2 of ({format_math(expr)}) dx."
        add_q(q_str, ans)

for _ in range(50):
    a = random.randint(1, 5)
    b = random.randint(1, 5)
    k = random.randint(-2, 2)
    expr = (a*x**2 + b)**3
    deriv = sp.diff(expr, x)
    ans = deriv.subs(x, k)
    if ans.is_Integer:
        q_str = f"Let f(x) = {format_math(expr)}. Find f'({k})."
        add_q(q_str, ans)

for _ in range(50):
    a = random.randint(-3, 3)
    b = random.randint(-3, 3)
    c = random.randint(1, 3)
    d = random.randint(1, 3)
    k = random.randint(0, 2)
    expr = (a*x + b) / (c*x + d)
    if c*k + d != 0:
        deriv = sp.diff(expr, x)
        ans = deriv.subs(x, k)
        if ans.is_Integer:
            q_str = f"Let f(x) = ({a}x + {b}) / ({c}x + {d}). Find f'({k})."
            add_q(q_str, ans)

with open('questions.js', 'w') as f:
    f.write("const QUESTIONS = ")
    json.dump(questions, f, indent=2)
    f.write(";\n")

print(f"Generated {len(questions)} calculus questions.")
