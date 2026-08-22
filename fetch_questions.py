import requests
import json
import time
import html

questions = []
for i in range(10): # 10 requests * 50 = 500 questions
    try:
        res = requests.get('https://opentdb.com/api.php?amount=50&type=multiple')
        data = res.json()
        if data['response_code'] == 0:
            for item in data['results']:
                # Decode HTML entities
                q = html.unescape(item['question'])
                a = html.unescape(item['correct_answer'])
                questions.append({"q": q, "a": a})
        time.sleep(5) # rate limit
    except Exception as e:
        print(f"Error: {e}")

# Write to questions.js
with open('questions.js', 'w') as f:
    f.write("const QUESTIONS = ")
    json.dump(questions, f, indent=2)
    f.write(";\n")
print(f"Saved {len(questions)} questions to questions.js")
