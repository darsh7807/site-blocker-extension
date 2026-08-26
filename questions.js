const QUESTIONS = [
  {
    "q": "Evaluate the definite integral from 0 to 4 of (-3x^2 + 3x - 3) dx. (Enter just the integer)",
    "a": "-52"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (3x^2 - 4x) dx. (Enter just the integer)",
    "a": "9"
  },
  {
    "q": "Evaluate the definite integral from 0 to 4 of (x^3 - x + 5) dx. (Enter just the integer)",
    "a": "76"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (2x^2 - 2x - 4) dx. (Enter just the integer)",
    "a": "-3"
  },
  {
    "q": "Evaluate the definite integral from 0 to 2 of (2x^3 + 3x - 2) dx. (Enter just the integer)",
    "a": "10"
  },
  {
    "q": "Evaluate the definite integral from 0 to 2 of (x^3 - 3x - 5) dx. (Enter just the integer)",
    "a": "-12"
  },
  {
    "q": "Evaluate the definite integral from 0 to 2 of (-4x^3 - 3x - 2) dx. (Enter just the integer)",
    "a": "-26"
  },
  {
    "q": "Evaluate the definite integral from 0 to 2 of (-3x^3 - x) dx. (Enter just the integer)",
    "a": "-14"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (4x^3 + x^2 - 2x + 5) dx. (Enter just the integer)",
    "a": "96"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (-2x^3 + 3x^2 - x - 1) dx. (Enter just the integer)",
    "a": "-21"
  },
  {
    "q": "Evaluate the definite integral from 0 to 4 of (-4x^3 + 3x^2 - 2x - 2) dx. (Enter just the integer)",
    "a": "-216"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (2x^3 + 3x^2 + 3x) dx. (Enter just the integer)",
    "a": "81"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (-4x^3 + 5x^2 + 2x - 2) dx. (Enter just the integer)",
    "a": "-33"
  },
  {
    "q": "Evaluate the definite integral from 0 to 3 of (4x^3 + x^2 + 3) dx. (Enter just the integer)",
    "a": "99"
  },
  {
    "q": "Let f(x) = 3x^4 + 4x^3 - 4x^2. Find f'(-2).",
    "a": "-32"
  },
  {
    "q": "Let f(x) = 2x^4 - 2x^3 + 4x^2. Find f'(-3).",
    "a": "-294"
  },
  {
    "q": "Let f(x) = 3x^4. Find f'(-1).",
    "a": "-12"
  },
  {
    "q": "Let f(x) = -x^4 + 3x^3 - 2x^2. Find f'(3).",
    "a": "-39"
  },
  {
    "q": "Let f(x) = -5x^4 + 4x^2. Find f'(-3).",
    "a": "516"
  },
  {
    "q": "Let f(x) = -4x^4 + 4x^3 - x^2. Find f'(-3).",
    "a": "546"
  },
  {
    "q": "Let f(x) = 3x^4 - 4x^3 - x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = -3x^4 + 5x^3 - x^2. Find f'(3).",
    "a": "-195"
  },
  {
    "q": "Let f(x) = -x^3 + 5x^2. Find f'(3).",
    "a": "3"
  },
  {
    "q": "Let f(x) = 2x^3 - 5x^2. Find f'(2).",
    "a": "4"
  },
  {
    "q": "Let f(x) = 5x^4 - 5x^3 + x^2. Find f'(2).",
    "a": "104"
  },
  {
    "q": "Let f(x) = -x^3 - 4x^2. Find f'(-2).",
    "a": "4"
  },
  {
    "q": "Let f(x) = 3x^4 + 2x^3 - 5x^2. Find f'(1).",
    "a": "8"
  },
  {
    "q": "Let f(x) = 3x^4 - 2x^3 - 3x^2. Find f'(-1).",
    "a": "-12"
  },
  {
    "q": "Let f(x) = -5x^4 - 4x^3 - x^2. Find f'(-1).",
    "a": "10"
  },
  {
    "q": "Let f(x) = -4x^4 + 2x^3 - 3x^2. Find f'(-2).",
    "a": "164"
  },
  {
    "q": "Let f(x) = x^4 - 4x^3 - 2x^2. Find f'(2).",
    "a": "-24"
  },
  {
    "q": "Let f(x) = x^3 + 2x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = x^4 - 5x^3 + 2x^2. Find f'(2).",
    "a": "-20"
  },
  {
    "q": "Let f(x) = -3x^3 - 4x^2. Find f'(3).",
    "a": "-105"
  },
  {
    "q": "Let f(x) = 4x^4 - 4x^3 - 4x^2. Find f'(3).",
    "a": "300"
  },
  {
    "q": "Let f(x) = -x^4 + 3x^2. Find f'(1).",
    "a": "2"
  },
  {
    "q": "Let f(x) = 4x^4 - 4x^3 + 4x^2. Find f'(2).",
    "a": "96"
  },
  {
    "q": "Let f(x) = 5x^4 + 4x^2. Find f'(-1).",
    "a": "-28"
  },
  {
    "q": "Let f(x) = 3x^4 + 4x^3 - 4x^2. Find f'(3).",
    "a": "408"
  },
  {
    "q": "Let f(x) = 2x^4 - 4x^3 - 4x^2. Find f'(-2).",
    "a": "-96"
  },
  {
    "q": "Let f(x) = -3x^4 + 5x^3 + 5x^2. Find f'(1).",
    "a": "13"
  },
  {
    "q": "Let f(x) = 5x^4 + 3x^3 - x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = -x^4 + 5x^3 - 4x^2. Find f'(-3).",
    "a": "267"
  },
  {
    "q": "Let f(x) = -2x^4 - 4x^3 - 3x^2. Find f'(1).",
    "a": "-26"
  },
  {
    "q": "Let f(x) = -5x^4 - 5x^3. Find f'(-1).",
    "a": "5"
  },
  {
    "q": "Let f(x) = x^4 + 4x^3 - 2x^2. Find f'(-1).",
    "a": "12"
  },
  {
    "q": "Let f(x) = -3x^3 - 5x^2. Find f'(-3).",
    "a": "-51"
  },
  {
    "q": "Let f(x) = x^4 + 5x^3 + 4x^2. Find f'(-2).",
    "a": "12"
  },
  {
    "q": "Let f(x) = -2x^4 - 3x^3 + 5x^2. Find f'(-1).",
    "a": "-11"
  },
  {
    "q": "Let f(x) = 5x^4 - 2x^3 - 2x^2. Find f'(1).",
    "a": "10"
  },
  {
    "q": "Let f(x) = 4x^4 + 3x^3 + 5x^2. Find f'(-2).",
    "a": "-112"
  },
  {
    "q": "Let f(x) = -4x^4 - 3x^2. Find f'(2).",
    "a": "-140"
  },
  {
    "q": "Let f(x) = 2x^4 - 3x^3 + 5x^2. Find f'(2).",
    "a": "48"
  },
  {
    "q": "Let f(x) = 4x^4 - 3x^3 + 4x^2. Find f'(2).",
    "a": "108"
  },
  {
    "q": "Let f(x) = 3x^4 - 2x^3 + 2x^2. Find f'(-1).",
    "a": "-22"
  },
  {
    "q": "Let f(x) = 5x^4 + x^3 - 5x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = -x^4 + 5x^3 + 4x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = -5x^4 + 2x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = 4x^4 + x^3 - 2x^2. Find f'(1).",
    "a": "15"
  },
  {
    "q": "Let f(x) = -4x^3 + x^2. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = -2x^4 - 5x^3 - x^2. Find f'(-3).",
    "a": "87"
  },
  {
    "q": "Let f(x) = 4x^4 + 3x^3 + 4x^2. Find f'(-1).",
    "a": "-15"
  },
  {
    "q": "Let f(x) = 4x^4 - 4x^3 - 5x^2. Find f'(-1).",
    "a": "-18"
  },
  {
    "q": "Let f(x) = -5x^4. Find f'(-1).",
    "a": "20"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-9*sin(x) - cos(x)) dx.",
    "a": "-10"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-6*sin(x) - 3*cos(x)) dx.",
    "a": "-9"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (6*sin(x) - 8*cos(x)) dx.",
    "a": "-2"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (6*sin(x) - 7*cos(x)) dx.",
    "a": "-1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (4*sin(x) + 4*cos(x)) dx.",
    "a": "8"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-sin(x) + 5*cos(x)) dx.",
    "a": "4"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (7*sin(x) + 6*cos(x)) dx.",
    "a": "13"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (9*sin(x) + 5*cos(x)) dx.",
    "a": "14"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (6*sin(x) - 8*cos(x)) dx.",
    "a": "-2"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-5*sin(x) - 4*cos(x)) dx.",
    "a": "-9"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-5*sin(x) - 9*cos(x)) dx.",
    "a": "-14"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (4*sin(x) - 8*cos(x)) dx.",
    "a": "-4"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-5*sin(x)) dx.",
    "a": "-5"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-3*sin(x) - 3*cos(x)) dx.",
    "a": "-6"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (4*sin(x) + 2*cos(x)) dx.",
    "a": "6"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (4*cos(x)) dx.",
    "a": "4"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (8*sin(x)) dx.",
    "a": "8"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-7*cos(x)) dx.",
    "a": "-7"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-4*sin(x) - 6*cos(x)) dx.",
    "a": "-10"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (2*sin(x) - 2*cos(x)) dx.",
    "a": "0"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (9*sin(x) + 3*cos(x)) dx.",
    "a": "12"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-5*sin(x) + 9*cos(x)) dx.",
    "a": "4"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (4*sin(x) - 10*cos(x)) dx.",
    "a": "-6"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (8*sin(x) - 2*cos(x)) dx.",
    "a": "6"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (2*sin(x) - cos(x)) dx.",
    "a": "1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-6*sin(x) - 3*cos(x)) dx.",
    "a": "-9"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (5*sin(x) + cos(x)) dx.",
    "a": "6"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-4*cos(x)) dx.",
    "a": "-4"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-10*cos(x)) dx.",
    "a": "-10"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-2*sin(x) - 6*cos(x)) dx.",
    "a": "-8"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-4*sin(x) + 5*cos(x)) dx.",
    "a": "1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (10*sin(x) - 2*cos(x)) dx.",
    "a": "8"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-4*sin(x) + cos(x)) dx.",
    "a": "-3"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (3*sin(x) - 5*cos(x)) dx.",
    "a": "-2"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-4*sin(x) + 7*cos(x)) dx.",
    "a": "3"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-8*sin(x) + 3*cos(x)) dx.",
    "a": "-5"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (5*sin(x) + 7*cos(x)) dx.",
    "a": "12"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-sin(x)) dx.",
    "a": "-1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (8*sin(x) - 7*cos(x)) dx.",
    "a": "1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (10*sin(x) + 9*cos(x)) dx.",
    "a": "19"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (5*sin(x) + 4*cos(x)) dx.",
    "a": "9"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (8*sin(x) + 3*cos(x)) dx.",
    "a": "11"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (4*sin(x) - 6*cos(x)) dx.",
    "a": "-2"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (2*sin(x) - 10*cos(x)) dx.",
    "a": "-8"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (10*sin(x) + cos(x)) dx.",
    "a": "11"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (-2*sin(x) + cos(x)) dx.",
    "a": "-1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (6*sin(x)) dx.",
    "a": "6"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (3*sin(x) - cos(x)) dx.",
    "a": "2"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (5*sin(x) - 4*cos(x)) dx.",
    "a": "1"
  },
  {
    "q": "Evaluate the definite integral from 0 to pi/2 of (2*sin(x) + 4*cos(x)) dx.",
    "a": "6"
  },
  {
    "q": "Let f(x) = (3x^2 + 4)^3. Find f'(-1).",
    "a": "-882"
  },
  {
    "q": "Let f(x) = (5x^2 + 5)^3. Find f'(-1).",
    "a": "-3000"
  },
  {
    "q": "Let f(x) = (5x^2 + 3)^3. Find f'(-1).",
    "a": "-1920"
  },
  {
    "q": "Let f(x) = (3x^2 + 3)^3. Find f'(1).",
    "a": "648"
  },
  {
    "q": "Let f(x) = (2x^2 + 3)^3. Find f'(-2).",
    "a": "-2904"
  },
  {
    "q": "Let f(x) = (2x^2 + 5)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (x^2 + 5)^3. Find f'(1).",
    "a": "216"
  },
  {
    "q": "Let f(x) = (5x^2 + 4)^3. Find f'(1).",
    "a": "2430"
  },
  {
    "q": "Let f(x) = (4x^2 + 1)^3. Find f'(-1).",
    "a": "-600"
  },
  {
    "q": "Let f(x) = (x^2 + 3)^3. Find f'(-1).",
    "a": "-96"
  },
  {
    "q": "Let f(x) = (5x^2 + 5)^3. Find f'(1).",
    "a": "3000"
  },
  {
    "q": "Let f(x) = (x^2 + 1)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (4x^2 + 4)^3. Find f'(-2).",
    "a": "-19200"
  },
  {
    "q": "Let f(x) = (x^2 + 1)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (5x^2 + 2)^3. Find f'(-2).",
    "a": "-29040"
  },
  {
    "q": "Let f(x) = (4x^2 + 2)^3. Find f'(1).",
    "a": "864"
  },
  {
    "q": "Let f(x) = (3x^2 + 4)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (4x^2 + 2)^3. Find f'(2).",
    "a": "15552"
  },
  {
    "q": "Let f(x) = (2x^2 + 3)^3. Find f'(2).",
    "a": "2904"
  },
  {
    "q": "Let f(x) = (4x^2 + 5)^3. Find f'(-2).",
    "a": "-21168"
  },
  {
    "q": "Let f(x) = (4x^2 + 3)^3. Find f'(1).",
    "a": "1176"
  },
  {
    "q": "Let f(x) = (x^2 + 1)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (5x^2 + 2)^3. Find f'(-2).",
    "a": "-29040"
  },
  {
    "q": "Let f(x) = (4x^2 + 4)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (5x^2 + 3)^3. Find f'(2).",
    "a": "31740"
  },
  {
    "q": "Let f(x) = (x^2 + 3)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (2x^2 + 3)^3. Find f'(-2).",
    "a": "-2904"
  },
  {
    "q": "Let f(x) = (4x^2 + 4)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (x^2 + 4)^3. Find f'(2).",
    "a": "768"
  },
  {
    "q": "Let f(x) = (3x^2 + 1)^3. Find f'(1).",
    "a": "288"
  },
  {
    "q": "Let f(x) = (3x^2 + 2)^3. Find f'(2).",
    "a": "7056"
  },
  {
    "q": "Let f(x) = (3x^2 + 1)^3. Find f'(2).",
    "a": "6084"
  },
  {
    "q": "Let f(x) = (x^2 + 4)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (3x^2 + 4)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (3x^2 + 3)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (3x^2 + 1)^3. Find f'(1).",
    "a": "288"
  },
  {
    "q": "Let f(x) = (x^2 + 1)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (5x^2 + 1)^3. Find f'(1).",
    "a": "1080"
  },
  {
    "q": "Let f(x) = (2x^2 + 4)^3. Find f'(-1).",
    "a": "-432"
  },
  {
    "q": "Let f(x) = (4x^2 + 2)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (2x^2 + 4)^3. Find f'(-1).",
    "a": "-432"
  },
  {
    "q": "Let f(x) = (3x^2 + 2)^3. Find f'(1).",
    "a": "450"
  },
  {
    "q": "Let f(x) = (5x^2 + 1)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (2x^2 + 1)^3. Find f'(-2).",
    "a": "-1944"
  },
  {
    "q": "Let f(x) = (x^2 + 5)^3. Find f'(-2).",
    "a": "-972"
  },
  {
    "q": "Let f(x) = (5x^2 + 1)^3. Find f'(2).",
    "a": "26460"
  },
  {
    "q": "Let f(x) = (x^2 + 3)^3. Find f'(-1).",
    "a": "-96"
  },
  {
    "q": "Let f(x) = (5x^2 + 1)^3. Find f'(-2).",
    "a": "-26460"
  },
  {
    "q": "Let f(x) = (2x^2 + 1)^3. Find f'(1).",
    "a": "108"
  },
  {
    "q": "Let f(x) = (3x^2 + 4)^3. Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (1x + 1) / (1x + 1). Find f'(0).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (2x + 0) / (1x + 1). Find f'(0).",
    "a": "2"
  },
  {
    "q": "Let f(x) = (0x + 2) / (2x + 2). Find f'(0).",
    "a": "-1"
  },
  {
    "q": "Let f(x) = (2x + 1) / (2x + 1). Find f'(1).",
    "a": "0"
  },
  {
    "q": "Let f(x) = (-3x + 3) / (2x + 1). Find f'(0).",
    "a": "-9"
  },
  {
    "q": "Let f(x) = (0x + -2) / (3x + 1). Find f'(0).",
    "a": "6"
  },
  {
    "q": "Let f(x) = (2x + -1) / (3x + 3). Find f'(0).",
    "a": "1"
  },
  {
    "q": "Let f(x) = (-3x + 2) / (2x + 1). Find f'(0).",
    "a": "-7"
  },
  {
    "q": "Let f(x) = (2x + -3) / (1x + 3). Find f'(0).",
    "a": "1"
  },
  {
    "q": "Let f(x) = (0x + 2) / (2x + 1). Find f'(0).",
    "a": "-4"
  },
  {
    "q": "Let f(x) = (1x + 2) / (3x + 1). Find f'(0).",
    "a": "-5"
  }
];
