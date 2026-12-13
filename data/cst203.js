/* CST203 — Scripting Languages (Python), Revised 2022 syllabus */
window.CST203 = {
  code: 'CST203',
  title: 'Scripting Languages (Python)',
  fullTitle: 'Scripting Languages (Python)',
  credits: 2, hours: 30, category: 'Program Core (PC)',
  aim: [
    'Learn scripting language features and programming.',
    'Learn Python through core language basics and program design techniques suitable for modern applications.',
    'Understand the wide range of programming facilities in Python covering graphics, GUI and data visualization.',
    'Utilize high-performance programming constructs to strengthen application development.'
  ],
  outcomes: [
    'Build programs with a scripting language and learn any other scripting language on their own.',
    'Design real-life situational problems and think creatively about solutions.',
    'Apply a solution clearly and accurately in a program using Python.',
    'Apply the best features of Python to program real-life problems.'
  ],
  refs: [
    'Taming Python by Programming — Jeeva Jose, Khanna Publishing House',
    'Core Python Programming — Dr. R. Nageswara Rao, Dreamtech Press',
    'Python Programming: Using Problem Solving Approach — Reema Thareja, Oxford',
    'Core Python Programming — Wesley J. Chun, Pearson',
    'Python for Programmers — P. Deitel & H. Deitel, Pearson',
    'Starting Out with Python — Tony Gaddis, Pearson',
    'Introduction to Computation and Programming Using Python — John V. Guttag, MIT Press',
    'Practical Programming: An Introduction to Computer Science using Python 3 — Paul Gries'
  ],
  units: [
    /* ===== UNIT 1 ===== */
    {
      id: 'u1', no: 1, title: 'Introduction, Variables and Data Types', hours: 7, module: 'A',
      topics: [
        {
          id: 'c3u1t1', title: 'History, features, installation & basic syntax of Python',
          video: 'Python history features installation basics tutorial for beginners',
          body: [
            ['p', '**Python** was created by **Guido van Rossum** and first released in **1991**. It is a high-level, interpreted, general-purpose language named after *Monty Python*, not the snake. It emphasises **code readability** with significant indentation.'],
            ['h', 'Key features'],
            ['ul', [
              '**Easy & readable** — English-like syntax, indentation instead of braces.',
              '**Interpreted** — executes line by line (no separate compile step); portable across platforms.',
              '**Dynamically typed** — no need to declare variable types.',
              '**Free & open source**, extensive standard library ("batteries included").',
              '**OOP, functional and procedural** paradigms supported.',
              '**Extensible** — can be embedded in C/C++ and called from other languages.',
              'Rich community, huge package ecosystem via **pip** (Preferred Installer Program).'
            ]],
            ['h', 'Installation & running Python'],
            ['ul', [
              'Download from python.org; during install tick **"Add Python to PATH"** (this sets the path so `python` works in terminal).',
              '**Interactive interpreter:** type `python` in cmd — commands execute immediately (mode 1).',
              '**Script mode:** write code in a file `prog.py` and run `python prog.py` (mode 2).',
              'IDEs: IDLE (ships with Python), VS Code, PyCharm, Jupyter.'
            ]],
            ['h', 'Basic syntax & indentation'],
            ['ul', [
              'Statements end with **no semicolon** (optional in Python).',
              'Blocks are defined by **indentation** (4 spaces standard) — a wrong indent raises `IndentationError`.',
              'Comments: `# single line` and `"""multi-line"""` / `\'\'\'...\'\'\'` triple-quoted.',
              'Multiple statements on one line with `;`; line continuation with `\\` or brackets.',
              'Python is **case-sensitive**: `Name` ≠ `name`.'
            ]],
            ['code', '# -*- coding: utf-8 -*-\ndef greet(name):                 # indentation defines the block\n    if name:                     # 4 spaces\n        print("Hello,", name)    # no semicolons needed\ngreet("CST student")'],
            ['kp', 'Python = Guido van Rossum, **1991**, interpreted, dynamically typed, indentation-based blocks, case-sensitive, `pip` = Preferred Installer Program.'],
            ['exam', 'Jun 2022: “interpreted language”, “PEP 8”, “PYTHONPATH”. Mar 2023: “Define python” with examples.']
          ]
        },
        {
          id: 'c3u1t2', title: 'Variables, numeric data types & type conversion',
          video: 'Python variables data types int float complex type conversion tutorial',
          body: [
            ['p', 'A **variable** is a name bound to an object. Python is dynamically typed: `x = 10` then `x = "hi"` simply rebinds the name. Rules: identifier must start with letter/underscore, contain letters/digits/underscore, not a keyword, case-sensitive.'],
            ['ul', [
              '**Numeric types:** `int` (arbitrary precision, no overflow: `10**100` works), `float` (double precision, `3.14`, `1e-3`), `complex` (`3+4j`, with `.real`, `.imag`).',
              'Old `long int` is merged into `int` in Python 3.',
              '**Type conversion functions:** `int()`, `float()`, `complex()`, `str()`, `chr()`, `ord()`, `hex()`, `oct()`, `bin()`.',
              '`int("42")` = 42; `int(3.9)` = 3 (truncates); `float("3.5")` = 3.5; `str(99)` = "99".',
              '`type(x)` returns the type; `isinstance(x, int)` checks membership.'
            ]],
            ['code', 'a = 10          # int\nb = 3.14        # float\nc = 2 + 3j      # complex\nprint(type(a), type(b), type(c))\nprint(int("55") + a, float("2.5") * 2)\nprint(7 / 2)    # 3.5 (true division)\nprint(7 // 2)   # 3   (floor division)\nprint(7 % 3)    # 1\nprint(2 ** 10)  # 1024'],
            ['kp', '`/` always gives float; `//` floors; `**` is power. `int` has unlimited precision in Python 3.'],
            ['exam', 'Mar 2023 MCQ: outputs with `//`, `%` and type() checks. Jun 2022 fill-up: “Long int occupies __ bytes” (conceptually platform int).']
          ]
        },
        {
          id: 'c3u1t3', title: 'Strings: literals, operations, slicing, methods & formatting',
          video: 'Python strings slicing methods string formatting tutorial examples',
          body: [
            ['p', 'Strings are **immutable sequences** of Unicode characters. Literals: `\'hello\'`, `"hello"`, `"""multi-line"""`, raw strings `r"\\n"` (no escape processing).'],
            ['h', 'Indexing & slicing'],
            ['formula', 's = "PYTHON" → s[0]=P … s[-1]=N ; s[1:4]="YTH" ; s[::-1] reverses ; len(s)=6'],
            ['ul', [
              'Positive indexes 0…n−1, negative from the end (−1 = last). Slice `s[start:stop:step]` — stop excluded.',
              'Concatenation `s1 + s2`, repetition `s * 3`, membership `\'py\' in s`.',
              'Comparisons are lexicographic (ASCII order).'
            ]],
            ['h', 'Common string methods'],
            ['ul', [
              'Case: `upper() lower() title() swapcase() capitalize()`.',
              'Search: `find() rfind() index() count() startswith() endswith()`.',
              'Edit: `replace(old,new) strip() lstrip() rstrip() center() ljust() rjust()`.',
              'Split/join: `split(sep) rsplit() splitlines() join(list)`.',
              'Test: `isalpha() isdigit() isalnum() isspace() isupper()`.',
              '`format()`: `"{} got {}".format(name, marks)` and f-strings: `f"{name}: {marks:.2f}"`.'
            ]],
            ['code', 's = "diploma"\nprint(s[2:-1])            # plom   (PYQ Mar 2023)\nprint(s.capitalize())      # Diploma\nprint("a,b,c".split(","))  # [\'a\', \'b\', \'c\']\nprint("-".join(["2024","03"]))  # 2024-03\nprint(f"marks={85.666:.1f}")     # marks=85.7\nprint(s[:3].upper() + s[3:])     # DIPlo ma → "DIPlo ma" style ops'],
            ['kp', 'Strings are **immutable** — methods return *new* strings; `s[0]="P"` raises TypeError. `input()` always returns a **string**.'],
            ['exam', 'Jun 2022 / Mar 2023 MCQs: `print("diploma"[2:-1])` → `plom`; which is False about strings (all methods convert — remember immutability).']
          ]
        },
        {
          id: 'c3u1t4', title: 'Lists, tuples, dictionaries & arrays',
          video: 'Python list tuple dictionary array operations slicing methods tutorial',
          body: [
            ['h', 'List — mutable, ordered'],
            ['ul', [
              'Define: `L = [1, 2, "hi", 6]` — **mixed types allowed** (heterogeneous).',
              'Slicing like strings: `L[1:7:2]`; functions: `len() max() min() sum() sorted()`.',
              'Methods: `append() extend() insert(i,x) remove(x) pop(i) reverse() sort() clear() index()`.',
              'Copying: `b = a.copy()` or `b = a[:]` (shallow) — `b = a` only copies the reference!',
              '`list(range(2,6))` → `[2, 3, 4, 5]`.'
            ]],
            ['h', 'Tuple — immutable, ordered'],
            ['ul', [
              '`t = (1, 2, 3)`; single element needs comma: `(5,)`. Faster than lists, usable as **dictionary keys**.',
              'Methods: `count() index()`; unpacking `a, b = 1, 2` (tuple packing/unpacking).'
            ]],
            ['h', 'Dictionary — key:value mappings (unordered in <3.7, insertion-ordered now)'],
            ['ul', [
              '`d = {1:"monday", 2:"tuesday"}` — keys must be **hashable** (immutable); duplicate keys overwrite.',
              'Access `d[1]` or `d.get(1, default)`; methods: `keys() values() items() get() pop() update() setdefault()`.',
              'Empty dict is `{}` (**not** `()` or `[]`).'
            ]],
            ['h', 'Arrays (module `array`)'],
            ['p', '`from array import array; a = array("i", [1,2,3])` — homogeneous typed sequence, memory-efficient like C arrays; less flexible than lists.'],
            ['code', 'L = [0, 91, 8, 751]\nprint(L[0:8:2])        # [0, 8]  → PYQ slicing MCQ\nL.sort(); print(L)     # [0, 8, 91, 751]\nL.reverse()\nd = {"abc":5, "def":6}\nprint(d.get("ghi", 0)) # 0 (no KeyError)\nt = (1, 2, 3)\nprint(t + (4,))        # (1, 2, 3, 4)'],
            ['kp', '**List mutable / tuple immutable / dict key-value**. `{}` = dict, `set([1,1,2,2,3])` → `{1,2,3}` (duplicates removed).'],
            ['exam', 'Mar 2023 MCQ: valid dictionary declaration `Day = {1:...}`; Jan 2024 MCQ: empty dict `{}`; Jun 2022: `print(list(range(2,6)))`.']
          ]
        },
        {
          id: 'c3u1t5', title: 'Operators, precedence & coding blocks (indentation)',
          video: 'Python operators precedence membership identity assignment operators tutorial',
          body: [
            ['ul', [
              '**Arithmetic:** `+ - * / // % **` (`**` highest, right-assoc).',
              '**Relational:** `< <= > >= == !=`.',
              '**Assignment:** `= += -= *= /= //= %= **=`; **multiple assignment:** `a, b = 2, 3` (tuple packing), `a = b = 0`.',
              '**Logical:** `and or not` — short-circuit evaluation; result is operand value (`3 and 4` → 4).',
              '**Bitwise:** `& | ^ ~ << >>` — `<<` left shift = multiply by 2ⁿ.',
              '**Membership:** `in`, `not in` (e.g. `x in list`, `\'a\' in "cat"`).',
              '**Identity:** `is`, `is not` — compare *object identity* (memory address), unlike `==` which compares values. `a is b` true only if same object (e.g. small interned ints).',
              '**Ternary:** `x if cond else y`.'
            ]],
            ['h', 'Operator precedence (high → low)'],
            ['formula', '** (power) → ~ +x -x (unary) → * / // % → + - → << >> → & → ^ → | → comparisons → not → and → or → if-else → lambda → assignment'],
            ['h', 'Coding blocks'],
            ['ul', [
              'Indentation (4 spaces) defines blocks — `if`, `for`, `while`, `def`, `class` bodies.',
              '`pass` = do nothing placeholder; `...` also valid.',
              'A colon `:` starts every block header.',
              'PEP 8 = the official style guide (naming, spacing, line length).'
            ]],
            ['code', 'x = 1 << 2 if True else 0   # ternary after shift\nprint(x)                    # 4\nprint(3 and 4, 0 or 5)      # 4 5\nprint([1,2] is [1,2])       # False (different objects)\na = b = 1; a, b = b, a      # swap via tuple unpacking'],
            ['kp', '`is` = identity (same object), `==` = equal value. `in`/`not in` = membership. Short-circuit: `and` stops at first falsy, `or` at first truthy.'],
            ['exam', 'Jun 2022: swap values with tuple unpacking; which operator has lowest priority; `a,b=b,a` output MCQs.']
          ]
        },
        {
          id: 'c3u1t6', title: 'Date and time handling',
          video: 'Python datetime time module date time formatting tutorial',
          body: [
            ['ul', [
              '`import time` — `time.time()` (epoch seconds), `time.sleep(n)`, `time.localtime()`, `time.asctime(t)`.',
              '`import datetime` — `datetime.date(2022,12,18)`, `datetime.datetime.now()`, `.strftime("%d-%m-%Y %H:%M")`, `.strptime(str, fmt)`.',
              'Age calculator pattern: get DOB and current date, subtract `date` objects → `timedelta` → days//365 etc. (lab program).'
            ]],
            ['code', 'import datetime\nd = datetime.date(2022, 12, 18)\nprint(d)                  # 2022-12-18\nprint(d.strftime("%d/%m/%Y"))  # 18/12/2022\nnow = datetime.datetime.now()\nprint(now.year, now.month, now.day)'],
            ['kp', 'Jun 2022 fill-up asked `time.asctime(time.localtime())` output pattern; lab requires age calculation using current system date.']
          ]
        }
      ],
      pyq: [
        { q: 'Define Python. Explain its key features and why it is called an interpreted language.', marks: 6, year: 'Mar 2023 / Jun 2022', type: 'subjective',
          a: [
            'Python is a **high-level, general-purpose, interpreted** scripting language created by Guido van Rossum (1991) that emphasises readability through indentation.',
            'Features: easy syntax; dynamically typed; interpreted & portable; free/open source; OOP + functional + procedural; extensive standard library; extensible; garbage collected; large community (pip/PyPI).',
            '**Interpreted:** source code is executed **line by line by the Python interpreter** at run time — there is no separate machine-code compilation step, which makes debugging interactive and platform-independent (you need only the interpreter, not a compiler).'
          ] },
        { q: 'What is the difference between list and tuple in Python? What are the key features of Python?', marks: 6, year: 'Jun 2022 / Jan 2024', type: 'subjective',
          a: [
            '1. **Mutability:** lists are **mutable** (elements changeable); tuples are **immutable** (fixed after creation).',
            '2. **Syntax:** `L = [1,2]` vs `t = (1,2)`; single-element tuple needs `(5,)`.',
            '3. **Performance:** tuples are faster and lighter; lists have richer methods (`append`, `sort`, `pop`).',
            '4. **Usage:** tuples can be **dictionary keys** and set elements (hashable); lists cannot.',
            '5. **Safety:** immutability makes tuples safe for constant data / multiple return values.',
            'Key features of Python: readable indentation-based syntax, dynamic typing, interpreted, batteries-included library, open source, cross-platform, OOP support.'
          ] },
        { q: 'Explain list slicing with examples. What is a Python Dictionary? Explain with an example.', marks: 6, year: 'Jan 2024', type: 'subjective',
          a: [
            '**Slicing** extracts a portion: `L[start:stop:step]` — start included, stop excluded, step stride. Examples: `L=[0,91,8,751]`; `L[0:8:2] → [0, 8]`; `L[1:3] → [91, 8]`; `L[::-1]` reverses; `L[:2] → [0, 91]`.',
            '**Dictionary** = unordered collection of **key→value** pairs with O(1) average lookup: `d = {1:\'monday\', 2:\'tuesday\'}`. Access `d[1]` or `d.get(3,\'?\')`. Methods: `keys() values() items() pop() update()`. Keys must be immutable (int/str/tuple); duplicate keys overwrite. Use for JSON-like records, frequency counting (`d[ch] = d.get(ch,0)+1`).'
          ] },
        { q: 'What is a lambda function? Give an example.', marks: 3, year: 'Jun 2022', type: 'short',
          a: ['A **lambda** is an **anonymous, single-expression** function: `lambda args: expression`. Example: `square = lambda x: x*x; print(square(5))  # 25`. Used where a small function is needed once — e.g. `sorted(L, key=lambda p: p[1])`, or with `map`/`filter`/`reduce`.' ] },
        { q: 'Differentiate between global() and locals(). Also local vs global variables.', marks: 4, year: 'Jun 2022', type: 'subjective',
          a: [
            '`globals()` returns a **dict of the current global symbol table**; `locals()` returns the **local symbol table** of the current scope.',
            'A **local variable** is created inside a function, exists only during the call, and is invisible outside; a **global variable** is defined at module level, visible/usable in all functions (read directly; modify with `global x`).',
            'Inside a function, an assignment creates/updates a *local* variable unless declared `global` (or `nonlocal` for enclosing function scope).'
          ] },
        { q: 'Explain break and continue statements with an example. How for loop differs from while loop?', marks: 6, year: 'Mar 2023 / Jan 2024', type: 'subjective',
          a: [
            '`break` **exits the loop entirely**; `continue` **skips the rest of the current iteration** and goes to the next test.',
            '```python\nfor i in range(1, 8):\n    if i == 3: continue   # skip 3\n    if i == 6: break      # stop at 6\n    print(i)              # 1 2 4 5\n```',
            '**for vs while:** `for` iterates over a **sequence/range** (count known, uses iterator protocol, cleaner for collections); `while` repeats while a **condition is True** (unknown iterations, needs manual variable update). Python has **no do-while**. `for` also supports `else` (runs if no break) — as does `while`.'
          ] },
        { q: 'What is the purpose of input() and print()? What does pip stand for?', marks: 4, year: 'Jun 2022 / Mar 2023', type: 'short',
          a: [
            '`input(prompt)` displays the prompt and **reads a line from stdin, returning it as a string** (convert with `int()`/`float()` for numbers). `print(*objects, sep=\' \', end=\'\\n\')` writes to stdout with optional separator/ending (e.g. `print(10,20,30,sep="/")` → `10/20/30`).',
            '`pip` = **Preferred Installer Program** — the standard package manager to install packages from PyPI (`pip install django`).'
          ] },
        { q: 'Write a Python program to print the factorial of a number. Also check palindrome.', marks: 6, year: 'Jun 2022', type: 'program',
          a: [
            '```python\nn = int(input("n = "))\nf = 1\nfor i in range(2, n+1):\n    f *= i\nprint("factorial =", f)\n\ns = input("string: ")\nprint("PALINDROME" if s == s[::-1] else "NOT")\n```',
            'Factorial: iterative `range` loop (guard `n>=0`). Palindrome: **slice `s[::-1]`** reverses the string — the idiomatic Python one-liner.'
          ] },
        { q: 'What are Python iterators? How do you generate random numbers?', marks: 4, year: 'Jun 2022', type: 'short',
          a: [
            'An **iterator** is an object implementing `__iter__` and `__next__` that returns elements one at a time and raises `StopIteration` when exhausted (`iter(L)` creates one; `next(it)` advances). `range`, lists, strings, generators are iterable.',
            'Random numbers: `import random` → `random.random()` (0–1), `random.randint(1,10)`, `random.choice(L)`, `random.shuffle(L)`; for reproducibility set `random.seed(n)`.'
          ] },
        { q: 'What is PEP 8? What is the purpose of the PYTHONPATH environment variable?', marks: 4, year: 'Jun 2022', type: 'short',
          a: [
            '**PEP 8** is the official **Python style guide** — conventions for indentation (4 spaces), naming (`snake_case`), imports, line length (79), spacing — making code consistent and readable.',
            '**PYTHONPATH** is an environment variable that tells the interpreter **where to search for modules** to import (additional directories beyond the default), e.g. `set PYTHONPATH=C:\\mylibs` lets `import mymodule` work.'
          ] }
      ],
      extra: [
        { q: 'Explain different types of arguments in Python functions: positional, default, keyword, variable-length.', marks: 6, type: 'revision',
          a: ['**Positional:** matched by order (`f(1,2)`). **Default:** `def f(a, b=10)` — optional. **Keyword:** `f(b=5, a=1)` — named, order-independent. **Variable-length:** `*args` (tuple of extra positionals), `**kwargs` (dict of extra keywords). Also: required args must come before defaults; `*args` before `**kwargs`.' ] },
        { q: 'Write a program to get the sum of digits of a number.', marks: 4, year: 'Jan 2024', type: 'revision',
          a: ['```python\nn = int(input())\ns = 0\nwhile n:\n    s += n % 10\n    n //= 10\nprint(s)\n```', 'Or one-liner: `s = sum(int(d) for d in str(n))`.'] },
        { q: 'What is the difference between a module and a package? Is pandas a module or package?', marks: 4, year: 'Mar 2023', type: 'revision',
          a: ['A **module** = a single `.py` file containing functions/classes (`math.py`). A **package** = a directory of modules with `__init__.py` (`numpy/` containing many submodules). `import pkg.mod` or `from pkg import mod`. **pandas** is a *package* (it contains many modules such as `pandas.core`, `pandas.io`).'] },
        { q: 'How can you generate comments of multiple lines? What is the use of pass statement?', marks: 3, type: 'revision',
          a: ['Multi-line comments: triple quotes `"""..."""` or `\'\'\'...\'\'\'` (technically string literals — often used as docstrings), or `#` on each line. **`pass`** is a null statement — a placeholder where syntax requires a statement (empty function body, stubs) that does nothing.'] },
        { q: 'Differentiate between break, continue and pass.', marks: 4, type: 'revision',
          a: ['`break` terminates the loop completely; `continue` skips to the next iteration; `pass` does nothing and is used as a placeholder when a statement is syntactically required but no action is needed.'] },
        { q: 'Write a Python program to find the most frequent word in a text read from a file.', marks: 6, type: 'revision',
          a: ['```python\ntext = open("in.txt").read().lower().split()\ncounts = {}\nfor w in text:\n    counts[w] = counts.get(w, 0) + 1\nbest = max(counts, key=counts.get)\nprint(best, counts[best])\n```', 'Uses dictionary frequency counting + `max(key=...)` — a classic lab exercise.'] },
        { q: 'How do you check the length of a list? Remove an item by value?', marks: 3, year: 'Jan 2024', type: 'revision',
          a: ['Length: `len(list)` (note `list.count(x)` is different — it counts occurrences of x). Remove by value: `L.remove(x)` (first occurrence; raises `ValueError` if absent), or `L.pop(i)` by index, or `del L[i]`, or `L.clear()`; or filter with `L = [v for v in L if v != val]`.'] },
        { q: 'Predict: a = 5, b = 6 → a, b = b, a → print(a, b)? Also int("5") vs float("5.0").', marks: 3, type: 'revision',
          a: ['`a, b = b, a` swaps via tuple packing/unpacking → prints **6 5**. `int("5")` → `5` (int), `float("5.0")` → `5.0` (float). Both convert strings to numbers; invalid strings raise `ValueError`.'] }
      ]
    },
    /* ===== UNIT 2 ===== */
    {
      id: 'u2', no: 2, title: 'Control Structures', hours: 5, module: 'A',
      topics: [
        {
          id: 'c3u2t1', title: 'Conditional blocks: if, else, elif',
          video: 'Python if elif else conditional statements tutorial examples',
          body: [
            ['code', 'marks = int(input())\nif marks >= 90:\n    grade = "A+"\nelif marks >= 75:\n    grade = "A"\nelif marks >= 60:\n    grade = "B"\nelif marks >= 40:\n    grade = "C"\nelse:\n    grade = "F"\nprint(grade)'],
            ['ul', [
              'Conditions are **expressions** (truthy/falsy); no parentheses needed; block starts with `:`.',
              'Falsy values: `0, 0.0, "", [], (), {}, None, False`; everything else is truthy.',
              '**Nested if** is allowed; `if-elif-else` chain evaluates top-down and takes the **first true** branch.',
              'Ternary one-liner: `grade = "Pass" if marks >= 40 else "Fail"`.',
              '`if x is None:` preferred over `== None` for singleton comparison.'
            ]],
            ['exam', 'Jan 2024 MCQ: purpose of `else` in if-else — “code to execute when the if condition is false”.']
          ]
        },
        {
          id: 'c3u2t2', title: 'Loops: for and while with iterations',
          video: 'Python for loop while loop range iteration tutorial',
          body: [
            ['h', 'for loop'],
            ['code', 'for i in range(1, 6):        # 1..5\n    print(i, end=" ")\nfor ch in "CST": print(ch)   # iterate string\nfor item in [10, 20]: print(item)\nfor k in d: print(k)          # dict keys'],
            ['ul', [
              '`range(start, stop, step)` — stop **excluded**; `range(n)` = 0…n−1.',
              'for walks any **iterable** (list, tuple, string, dict, set, file object, generator).',
              'Loops can have `else:` — runs only if the loop finished **without break**.'
            ]],
            ['h', 'while loop'],
            ['code', 'n = 5\nwhile n > 0:\n    print(n)\n    n -= 1          # manual update — forget this → infinite loop\nelse:\n    print("done")   # runs when condition becomes false'],
            ['ul', [
              'Use `while` when iterations depend on a condition, not a sequence.',
              'Always ensure the condition eventually becomes false, or exit with `break`.',
              'Common: input validation loops, sentinel-controlled reading.'
            ]],
            ['exam', 'Mar 2023: `for j in range(1,5): print(j)` → 1 2 3 4 MCQ; Jun 2022 fill-up on range output.']
          ]
        },
        {
          id: 'c3u2t3', title: 'Loop manipulation: break, continue, else & pass',
          video: 'Python break continue else pass in loops tutorial',
          body: [
            ['code', 'for i in range(1, 11):\n    if i % 2 == 0:\n        continue        # skip even\n    if i > 7:\n        break           # stop\n    print(i, end=" ")    # 1 3 5 7\nelse:\n    print("no break")    # NOT printed (break happened)'],
            ['ul', [
              '**`break`** — leaves the *innermost* loop immediately; loop `else` is skipped.',
              '**`continue`** — abandons current iteration, jumps to next test.',
              '**`else` on loops** — executes when the loop ends *naturally* (condition false / iterator exhausted) — great for “search then report not found”.',
              '**`pass`** — no-op placeholder (e.g. inside an empty `if` body you plan to fill later).',
              'These work in both `for` and `while`.'
            ]],
            ['kp', 'Loop-else runs only when **no break** occurred — unique to Python among mainstream languages.'],
            ['exam', 'Jun 2022: “differentiate continue and break” (2 marks); Jan 2024: utility of pass and else clause of for.']
          ]
        },
        {
          id: 'c3u2t4', title: 'Programming patterns using conditionals & loops',
          video: 'Python programs patterns prime numbers fibonacci sum of digits loops',
          body: [
            ['ul', [
              '**Sum/average of first n naturals:** loop + accumulator.',
              '**Prime check:** loop `2…√n` with `%`.',
              '**Fibonacci:** `a, b = 0, 1` then `a, b = b, a+b` in a for loop — elegant tuple swap.',
              '**Linear / binary search** over lists (also in lab list).',
              '**Patterns:** nested loops printing stars/numbers (`for i in range(n): print("*"*i)`).',
              '**Command-line args:** `import sys; a, b = int(sys.argv[1]), int(sys.argv[2])`.'
            ]],
            ['code', '# primes in range\nlo, hi = int(input()), int(input())\nfor n in range(lo, hi+1):\n    if n > 1 and all(n % d for d in range(2, int(n**0.5)+1)):\n        print(n, end=" ")'],
            ['exam', 'Lab programs directly become 6-mark questions: palindrome, prime, Fibonacci, sum of digits, most-frequent word.']
          ]
        }
      ],
      pyq: [
        { q: 'Explain the different types of loops available in Python with suitable examples.', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '1. **`for` loop** — iterates over a sequence/iterable: `for i in range(5): print(i)`. Used when the number of iterations is known; supports `else`.',
            '2. **`while` loop** — repeats while a condition holds: `n=5; while n: print(n); n-=1`. Used when iterations are condition-driven.',
            '3. (Nested loops) loops inside loops for matrices/patterns.',
            'Python has **no do-while**. Both loops support `break`, `continue`, `else`, and `pass`. `range(start, stop, step)` controls for-loop counts; `stop` is exclusive.'
          ] },
        { q: 'How is a for loop different from a while loop? Write a program to get the sum of digits of a number.', marks: 6, year: 'Jan 2024', type: 'subjective',
          a: [
            '**for:** iterates over an *iterable* (known/count-driven), no manual update needed, faster for sequences. **while:** repeats until a *condition* is false, requires updating the controlling variable inside, used for indefinite iteration (sentinels, menus).',
            '```python\nn = int(input("n = "))\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint("sum of digits =", s)\n```'
          ] },
        { q: 'Differentiate between continue and break statement.', marks: 4, year: 'Jun 2022', type: 'subjective',
          a: [
            '`continue` **skips the remainder of the current iteration** and control jumps to the next iteration/test — the loop continues.',
            '`break` **terminates the loop completely** and control moves to the statement after the loop (loop `else` block does not run).',
            'Example: `for i in range(5): if i==2: continue; if i==4: break; print(i)` → prints 0 1 3.'
          ] },
        { q: 'What is an if statement and how do you use it to make decisions? Write a program to check whether a number is prime or not.', marks: 6, year: 'Mar 2023', type: 'program',
          a: [
            '`if <condition>: <block>` executes the indented block only when the condition is truthy; `elif` adds more conditions, `else` handles the fallback.',
            '```python\nn = int(input())\nif n < 2:\n    print("not prime")\nelse:\n    for d in range(2, int(n**0.5) + 1):\n        if n % d == 0:\n            print("not prime")\n            break\n    else:\n        print("prime")\n```',
            'Uses the **for-else** idiom: `else` runs only when no divisor was found (no break).'
          ] },
        { q: 'What is the utility of the else clause of a for loop? Give an example.', marks: 4, year: 'Jan 2024', type: 'short',
          a: ['The `else` block of a loop runs **only if the loop completed without `break`** — used to detect “search finished, not found”. Example: search for a factor; if none found and no break, `else` prints “prime”.' ] },
        { q: 'What is the utility of a pass statement?', marks: 2, year: 'Jan 2024', type: 'short',
          a: ['`pass` is a **null operation** — syntactically it fills a block where a statement is required but nothing should happen (stub functions, empty `if` branches, class placeholders). It prevents `IndentationError`/`SyntaxError`.' ] },
        { q: 'Write a Python program to check whether the number given is a palindrome or not.', marks: 6, year: 'Mar 2023', type: 'program',
          a: ['```python\nn = int(input("n = "))\norig = n\nrev = 0\nwhile n:\n    rev = rev * 10 + n % 10\n    n //= 10\nprint("palindrome" if orig == rev else "not palindrome")\n```', 'Alternative (string method): `s = str(orig); print(s == s[::-1])`. Both are accepted in exams.'] },
        { q: 'Write a Python program to print multiplication table from 1 to 10.', marks: 6, year: 'Mar 2023', type: 'program',
          a: ['```python\nfor i in range(1, 11):\n    for j in range(1, 11):\n        print(f"{i*j:4d}", end="")\n    print()\n```', 'Outer loop = table number, inner = multiplier; nested loops demonstrate multi-dimensional iteration (also print with `sep`/`end` control).'] }
      ],
      extra: [
        { q: 'Write a script to deliberately raise an IndentationError and correct it.', marks: 4, type: 'revision',
          a: ['Write `if True:` followed by a non-indented `print("x")` → Python raises `IndentationError: expected an indented block`. Fix by indenting the print by 4 spaces. Demonstrates that **whitespace is syntax** in Python.'] },
        { q: 'Convert a for loop to a while loop (and explain equivalence).', marks: 4, type: 'revision',
          a: ['`for i in range(n): body` ⇔ `i = 0\nwhile i < n:\n    body\n    i += 1`. for handles initialization/test/increment automatically; while exposes all three so you must update manually or risk an infinite loop.'] },
        { q: 'Predict the output: for j in range(1,5): print(j, end="")', marks: 2, year: 'Jun 2022', type: 'revision',
          a: ['`range(1,5)` yields 1,2,3,4 (stop exclusive) → output **1234** (with default end newline: printed on separate lines).'] },
        { q: 'What happens if you forget to update the variable in a while loop?', marks: 2, type: 'revision',
          a: ['The condition never changes → **infinite loop**. Fix: update inside body, or use `break`, or prefer a for loop over a range.'] },
        { q: 'Write a program using while loop to reverse a number.', marks: 4, type: 'revision',
          a: ['```python\nn = int(input())\nwhile n:\n    print(n % 10, end="")\n    n //= 10\n```', 'Each iteration emits the last digit (`%10`) and drops it (`//=10`) — effectively prints the reversed digits.'] },
        { q: 'Explain nested loop with an example that prints a star triangle.', marks: 4, type: 'revision',
          a: ['A loop inside another loop: outer loop controls rows, inner loop controls columns. `for i in range(1,6): print("*" * i)` prints a left-aligned triangle of height 5 using string repetition (inner loop implicit). Classic explicit form: nested `for j in range(i): print("*", end="")` then newline.'] }
      ]
    },
    /* ===== UNIT 3 ===== */
    {
      id: 'u3', no: 3, title: 'Functions, Modules and Packages', hours: 6, module: 'B',
      topics: [
        {
          id: 'c3u3t1', title: 'Defining & calling functions, parameters, argument types',
          video: 'Python functions parameters arguments optional named arbitrary args tutorial',
          body: [
            ['code', 'def greet(name, greeting="Hello"):     # default parameter\n    return f"{greeting}, {name}"\n\nprint(greet("Rina"))                    # Hello, Rina\nprint(greet("Rina", greeting="Hi"))     # keyword argument'],
            ['ul', [
              '`def` defines, calling passes **objects** (no copy) — see pass-by-object-reference below.',
              '**Parameters:** required positional, **default** (`b=10`), **named/keyword** at call site (`b=5`), **arbitrary:** `*args` (tuple), `**kwargs` (dict).',
              '**Optional & named arguments** let callers skip defaults; keyword args improve clarity.',
              '**Passing arguments from a tuple:** `args = (1,2); f(*args)` unpacks; `d = {"x":1}; f(**d)`.',
              'Return with `return expr`; no return → `None`. Multiple values returned as a tuple: `return a, b`.',
              '`lambda` for small anonymous functions; recursion allowed.'
            ]],
            ['kp', '**Pass by object reference (pass by assignment):** the argument object is passed *by reference to the object*, but rebinding the parameter name does not affect the caller — mutating a **mutable** object (list/dict) *does* affect it.'],
            ['exam', 'Mar 2023: required vs default arguments; Jan 2024: positional/default/variable-length short notes.']
          ]
        },
        {
          id: 'c3u3t2', title: 'Variable scope & binding: local, nonlocal, global, class scope',
          video: 'Python variable scope local global nonlocal LEGB rule tutorial',
          body: [
            ['ul', [
              '**Local:** created inside a function; exists only during calls; looked up first.',
              '**Enclosing (nonlocal):** variables of an *enclosing* function (closures) — declare with `nonlocal x` to modify them from a nested function.',
              '**Global:** module-level; read anywhere; modify inside a function only with `global x`.',
              '**Class scope:** names defined in a class body (methods do not see them by default — use `self.attr`).',
              'Lookup order (LEGB): **L**ocal → **E**nclosing → **G**lobal → **B**uilt-in.'
            ]],
            ['code', 'count = 0                     # global\ndef outer():\n    n = 0                      # enclosing for inner\n    def inner():\n        nonlocal n\n        n += 1                 # modifies outer\'s n\n        global count\n        count += 1             # modifies module count\n    inner(); inner()\n    return n\nprint(outer(), count)          # 2 2'],
            ['kp', 'Assignment inside a function creates a *local* by default — forgetting `global`/`nonlocal` causes `UnboundLocalError`.'],
            ['exam', 'Jan 2024: differentiate local and global variables with examples (4 marks).']
          ]
        },
        {
          id: 'c3u3t3', title: 'Modules: grouping code, importing own & external modules',
          video: 'Python modules import own module external modules tutorial',
          body: [
            ['p', 'A **module** = a `.py` file containing definitions (functions, classes, variables) — Python\'s unit of code organisation.'],
            ['ul', [
              '**Import styles:** `import math`; `from math import sqrt`; `import math as m`; `from math import *` (discouraged — pollutes namespace).',
              'Importing **own module:** create `mymod.py`, put code in it, `import mymod` (file must be on `sys.path` — same folder).',
              'Every module runs once on import; guard with `if __name__ == "__main__":` so test code runs only when executed directly.',
              '`dir(m)` lists names; `help(m)` shows docs; `sys.modules` caches imported modules.',
              'External packages are installed with `pip install name` (e.g. `pip install django`).'
            ]],
            ['code', '# mymod.py\ndef add(a, b):\n    return a + b\nif __name__ == "__main__":\n    print(add(2, 3))     # runs only when this file is executed\n\n# main.py\nimport mymod\nprint(mymod.add(10, 20))'],
            ['kp', 'Module = single `.py` file; `from x import *` is bad practice; `__name__ == "__main__"` guard is the standard pattern.'],
            ['exam', 'Mar 2023: “example of importing a module”; Jan 2024 MCQ: valid import forms (include alias).']
          ]
        },
        {
          id: 'c3u3t4', title: 'Packages: grouping modules into packages',
          video: 'Python packages __init__ directory structure tutorial',
          body: [
            ['ul', [
              'A **package** is a **directory of modules** with an `__init__.py` file (marks it as a package; may be empty).',
              'Hierarchical: `mypkg/__init__.py`, `mypkg/utils.py`, `mypkg/io/readers.py`.',
              'Import: `import mypkg.utils`, `from mypkg.utils import helper`.',
              'Namespace packages (Py3.3+) can work without `__init__.py`, but including it is best practice.',
              'Examples of packages: `numpy`, `pandas`, `django` (a package containing many subpackages).'
            ]],
            ['kp', '**Module = file, Package = folder of modules (+ `__init__.py`)** — a favourite 2-mark question.'],
            ['exam', 'Mar 2023: “difference between module and package? Is pandas a module or package?” → package.']
          ]
        }
      ],
      pyq: [
        { q: 'What do you mean by module and package? Is pandas a module or package? Explain.', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Module:** a single `.py` file containing Python definitions — the basic unit of reuse (`math.py`). Imported with `import math`.',
            '**Package:** a *directory* of related modules with `__init__.py`; supports hierarchical naming (`numpy.linalg`).',
            'Difference: file vs folder; package can contain modules and sub-packages; imports like `pkg.mod`.',
            '**pandas is a package** — it ships many modules/sub-packages (`pandas.core`, `pandas.io`, `pandas.plotting`) inside the `pandas/` directory.'
          ] },
        { q: 'Explain different types of parameters/arguments with example: positional, default, variable-length.', marks: 6, year: 'Jan 2024', type: 'subjective',
          a: [
            '**Positional:** matched by order — `f(1, 2)` binds to `(a, b)`.',
            '**Default:** `def f(a, b=10)` — `b` optional; callers may omit it. Required params must precede defaults.',
            '**Keyword:** `f(b=5, a=1)` — named at call site, order-independent.',
            '**Variable-length:** `def f(*args)` collects extra positionals into a tuple; `def f(**kwargs)` collects extra keywords into a dict.',
            'Also **immutable vs mutable argument behaviour:** modifying a list passed in changes the original (object reference), but reassigning the parameter name does not.'
          ] },
        { q: 'What is the purpose of return statement in Python function? Give example.', marks: 4, year: 'Mar 2023', type: 'short',
          a: ['`return` **ends the function and sends a value back to the caller**; without it the function returns `None`. Example: `def square(x): return x*x` → `y = square(4)` gives `y = 16`. Multiple values: `return a, b` (a tuple). It can appear anywhere; code after it in the same path never runs.'] },
        { q: 'Differentiate between globals() and locals() with example.', marks: 4, year: 'Jun 2022', type: 'subjective',
          a: ['`globals()` returns a **dictionary of the module-level symbol table** (all global names); `locals()` returns the **dictionary of the current local scope** — inside a function it mirrors local variables, at module level it behaves like `globals()`.', 'Example: inside a function, `print(locals())` shows `\'x\': 5`; modifying `globals()["x"] = 9` changes the global `x`.'] },
        { q: 'What is the main purpose of using functions in Python?', marks: 2, year: 'Jan 2024', type: 'short',
          a: ['To **organise code into reusable, named blocks** — reduce repetition (DRY principle), enable modular design, easier testing/debugging, and abstraction of complex logic behind a simple call.'] },
        { q: 'Explain arbitrary arguments associated with function with example. What do you mean by required and default argument?', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Arbitrary:** `*args` collects any number of *positional* arguments into a **tuple**; `**kwargs` collects any number of *keyword* arguments into a **dict**.',
            '```python\ndef total(*nums):\n    return sum(nums)\nprint(total(1,2,3))   # 6\n\ndef show(**info):\n    for k, v in info.items(): print(k, v)\nshow(name="Rina", roll=12)\n```',
            '**Required argument:** must be supplied or `TypeError` is raised. **Default argument:** has a value in the signature (`def f(a, b=10)`) and may be omitted at call time.'
          ] },
        { q: 'Write a Python code to add the values of two variables using a function.', marks: 4, year: 'Jun 2022', type: 'program',
          a: ['```python\ndef add(a, b):\n    return a + b\nx = int(input("a = "))\ny = int(input("b = "))\nprint("sum =", add(x, y))\n```', 'Shows define → call → return → print flow.'] },
        { q: 'Show how to pass a list to a function using suitable code. Can the function modify the original list?', marks: 4, year: 'Jan 2024', type: 'program',
          a: ['```python\ndef double(L):\n    for i in range(len(L)):\n        L[i] *= 2        # mutates the SAME list object\nL = [1, 2, 3]\ndouble(L)\nprint(L)   # [2, 4, 6]\n```', '**Yes** — lists are mutable objects passed by object reference; mutations are visible to the caller. Reassigning (`L = []`) inside would NOT affect the caller\'s list.'] }
      ],
      extra: [
        { q: 'What is recursion in Python? Give a recursive factorial example and its base case.', marks: 4, type: 'revision',
          a: ['A function calling itself with a smaller input until a **base case**: `def fact(n): return 1 if n<=1 else n*fact(n-1)`. Python limits recursion depth (~1000) and raises `RecursionError` if the base case is missing.'] },
        { q: 'Explain the filter(), map() and reduce() functions with examples.', marks: 6, type: 'revision',
          a: ['`map(f, L)` applies f to every element → iterator of results: `map(str, [1,2])`. `filter(f, L)` keeps elements where f is truthy: `filter(lambda x: x%2==0, L)`. `reduce(f, L)` folds the sequence to one value (needs `from functools import reduce`): `reduce(lambda a,b: a*b, L)'] },
        { q: 'What is a docstring? Why is it useful?', marks: 3, type: 'revision',
          a: ['A string literal as the first statement of a function/module/class, written in `"""triple quotes"""`. It documents parameters/returns, is accessible via `help()` and `fn.__doc__`, and serves as in-code documentation (PEP 257).'] },
        { q: 'Can a function return multiple values? Show how.', marks: 3, type: 'revision',
          a: ['Yes — `return a, b` returns a **tuple** (automatic packing). Caller unpacks: `x, y = f()` or indexes `r[0]`, `r[1]`.' ] },
        { q: 'What is the difference between a function and a method?', marks: 3, type: 'revision',
          a: ['A **function** is standalone (`def f():`) called as `f()`; a **method** is a function defined *inside a class* and called on an object (`obj.m()`), receiving `self` implicitly. Bound methods exist on instances; static/class methods behave differently.'] },
        { q: 'Write a function nearly_equal(a, b) that returns True if b can be generated by a single mutation of a (lab program).', marks: 5, type: 'revision',
          a: ['If lengths differ by more than 1 → False. Scan for the first mismatch; if counts of remaining differing chars > 1 → False; else True. Handles one insertion/deletion/substitution — tests careful index logic.'] }
      ]
    },
    /* ===== UNIT 4 ===== */
    {
      id: 'u4', no: 4, title: 'File I/O, Text Processing, Regular Expressions', hours: 6, module: 'C',
      topics: [
        {
          id: 'c3u4t1', title: 'Keyboard input, printing & file modes/permissions',
          video: 'Python file input output modes open read write tutorial',
          body: [
            ['ul', [
              '**Input:** `input("prompt")` → string from stdin (old `raw_input` was Python 2).',
              '**Output:** `print(*objects, sep=\' \', end=\'\\n\', flush=False)`.',
              '**Modes:** `r` read (default, file must exist), `w` write (truncate/create), `a` append (create if needed), `x` exclusive create, `b` binary flag, `t` text (default), `+` update (read+write): `r+`, `w+`, `a+`.',
              'Permissions in the mode string, e.g. `open("f.txt", "r", encoding="utf-8")`.'
            ]],
            ['code', 'f = open("data.txt", "w")     # creates/truncates\nf.write("line1\\n")\nf.close()                     # always close (or use with)\n\nwith open("data.txt") as f:   # auto-closes\n    for line in f: print(line.strip())'],
            ['kp', 'Default mode = `r`. `w` **erases** old content; `a` keeps it and writes at the end. Prefer `with open(...)` — it closes automatically even on errors.'],
            ['exam', 'Jun 2022 MCQ: default access mode → `r`; Mar 2023: different file access modes with examples.']
          ]
        },
        {
          id: 'c3u4t2', title: 'Read/write functions and other file operations',
          video: 'Python file methods read readline readlines write seek tell flush tutorial',
          body: [
            ['table', {
              head: ['Function', 'Work'],
              rows: [
                ['`read(n)`', 'read n chars (all if n omitted)'],
                ['`readline()`', 'read one line including `\\n`'],
                ['`readlines()`', 'read all lines into a **list**'],
                ['`write(s)`', 'write string s, returns char count'],
                ['`writelines(list)`', 'write a list of strings (no newlines added)'],
                ['`open() / close()`', 'open file / release resources'],
                ['`tell()`', 'current position (byte offset)'],
                ['`seek(offset, whence)`', 'move position (0=set, 1=cur, 2=end)'],
                ['`flush()`', 'push buffered data to disk now'],
                ['`fileno()`', 'underlying OS file descriptor int'],
                ['`isatty()`', 'True if connected to a terminal'],
                ['`next(f)`', 'read next line (file is an iterator)'],
                ['`truncate()`', 'shrink file to current position']
              ]
            }],
            ['h', 'Redirecting output streams'],
            ['code', 'import sys\n# redirect print to a file\nwith open("out.txt", "w") as f:\n    old = sys.stdout; sys.stdout = f\n    print("this goes to out.txt")\n    sys.stdout = old\n# or simply:\nprint("hello", file=open("out.txt", "a"))'],
            ['p', 'Also `sys.stdin`, `sys.stderr`; shell-style redirection via `sys.stdout = open(...)` or contextlib.'],
            ['exam', 'Jun 2022: explain read(), write() methods (4 marks); purpose of flush()/isatty() (short).']
          ]
        },
        {
          id: 'c3u4t3', title: 'Text processing & pattern matching with Regular Expressions',
          video: 'Python regular expressions re module match search findall sub split tutorial',
          body: [
            ['p', 'The `re` module provides **pattern matching and searching** — the heart of text processing.'],
            ['ul', [
              '`re.match(p, s)` — match **only at the beginning**; returns match object or None.',
              '`re.search(p, s)` — first occurrence **anywhere**.',
              '`re.findall(p, s)` — **list of all** matches (strings).',
              '`re.finditer(p, s)` — iterator of match objects (with positions).',
              '`re.compile(p)` — pre-compile a **regex object** for reuse (faster in loops).',
              '`re.sub(p, r, s)` / `re.subn(...)` — replace (subn also returns count).',
              '`re.split(p, s)` — split by pattern.'
            ]],
            ['h', 'Pattern elements'],
            ['ul', [
              '`.` any char, `\\d` digit, `\\D` non-digit, `\\w` word char, `\\s` whitespace, anchors `^ $`.',
              'Quantifiers: `*` 0+, `+` 1+, `?` 0/1, `{m,n}` counts.',
              'Classes `[a-z]`, groups `(...)`, alternation `|`, escapes `\\.`.'
            ]],
            ['code', 'import re\ns = "Order 12345 placed on 2024-01-15"\nprint(re.findall(r"\\d+", s))        # [\'12345\']\nprint(re.search(r"\\d{4}-\\d{2}-\\d{2}", s).group())  # 2024-01-15\nrx = re.compile(r"\\bcat\\w*")\nprint(rx.findall("cat catalog concatenate"))  # [\'cat\', \'catalog\', \'concatenate\']\nprint(re.sub(r"\\d+", "#", s))       # Order # placed on #-#-#\nprint(re.split(r"[,;]\\s*", "a, b;c"))  # [\'a\', \'b\', \'c\']'],
            ['kp', 'match = start-only; search = anywhere; findall = all as strings. `\\d` digit, `\\w` word, `\\s` space; compile once for reuse.'],
            ['exam', 'Jun 2022: “write a regular expression to search digit inside a string”; Mar 2023: explain find() vs regex approach.']
          ]
        }
      ],
      pyq: [
        { q: 'Describe the different access modes of the files with an example. Discuss read() and write() methods of the file object.', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            'Access modes in `open()`: **`r`** read-only (default; error if missing); **`w`** write-only (creates/truncates — old data lost); **`a`** append (creates if needed; writes at end); **`x`** create-exclusive (error if exists); **`b`** binary mode (e.g. `rb`, `wb`); **`+`** update mode (`r+` read+write existing, `w+` truncate+rw, `a+` append+read).',
            '`read(n)` returns n characters (whole file if n omitted) as a **string**; `readline()` returns one line; `readlines()` returns a **list** of lines. `write(s)` writes the string and returns the number of characters written — it does **not** add `\\n` automatically; `writelines(seq)` writes a sequence of strings as-is. Always `close()` or use `with`.'
          ] },
        { q: 'What is pattern matching? Explain re.match, re.search, re.findall with example.', marks: 6, year: 'Jun 2022 / Mar 2023', type: 'subjective',
          a: [
            '**Pattern matching** = searching a string for a sequence that conforms to a **regular expression** pattern.',
            '`re.match(r\'\\d+\', "123abc")` → matches only if digits are at the **start** (here yes). `re.match(r\'\\d+\', "abc123")` → None.',
            '`re.search(r\'\\d+\', "abc123")` → finds `123` **anywhere**.',
            '`re.findall(r\'[a-z]+\', "Hi Cat Dog")` → `[\'i\', \'cat\', \'dog\']` — all matches as plain strings.',
            'Use `match.group()` to extract text; `\\d+` = one-or-more digits.'
          ] },
        { q: 'What are input and output files? How do you use them in Python?', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Input file:** a file *read from* (program is the consumer) — open with `r`/`rb` and use `read()/readline()/for line in f`.',
            '**Output file:** a file *written to* by the program — open with `w` (new/truncate) or `a` (append) and use `write()/writelines()`.',
            'Typical flow: open → read input file, process → write results to output file → close. Use `with open(...) as f:` for safe auto-close. Example: count characters/words/lines in `in.txt` and write stats to `out.txt`.'
          ] },
        { q: 'Write a Python program to calculate the length of a string. What is the purpose of flush()?', marks: 5, year: 'Mar 2023', type: 'program',
          a: [
            '```python\ns = input("string: ")\nprint("length =", len(s))\n# without builtin:\nn = 0\nfor ch in s: n += 1\nprint("length =", n)\n```',
            '`flush()` forces any **buffered (cached) data** in a file/stream to be written to the underlying device immediately — important before a crash, when reading a live file, or when a prompt must appear without a newline (interactive output).'
          ] },
        { q: 'What is the purpose of isatty()? What does the open() function do?', marks: 4, year: 'Jun 2022', type: 'short',
          a: ['`file.isatty()` returns **True if the file object is connected to a terminal/tty device** (interactive), else False — used to detect interactive mode (e.g. prompt only when a human is attached).', '`open(name, mode)` opens a file, creates a **file object** bound to it, and positions the stream according to the mode; it raises `FileNotFoundError` if `r` mode file is missing. Returns None… no — returns the file object; use `with` for safety.'] },
        { q: 'Write a program that reads a file and prints each line in reverse order (lab program).', marks: 6, type: 'program',
          a: ['```python\nwith open("in.txt") as f:\n    lines = f.readlines()\nfor line in reversed(lines):\n    print(line.rstrip("\\n")[::-1])   # optional: reverse chars too\n```', 'Or store lines then iterate from the end — demonstrates `readlines()` + `reversed()`.'] },
        { q: 'Differentiate between read() and readline(); write() and writelines().', marks: 4, type: 'revision',
          a: ['`read()` reads **whole file/next n chars** as one string; `readline()` reads **one line** (incl. `\\n`) and stops. `write(s)` writes a **single string**; `writelines(seq)` writes a **list/tuple of strings** without adding separators/newlines.'] },
        { q: 'How can you generate random numbers and find most frequent words in a file?', marks: 4, type: 'revision',
          a: ['Random: `import random; random.randint(1,100)`. Most frequent words: read file → `split()` → frequency dict with `d[w]=d.get(w,0)+1` → `max(d, key=d.get)` (or `collections.Counter(text.split()).most_common(1)`).'] }
      ],
      extra: [
        { q: 'Differentiate between text mode and binary mode file opening.', marks: 3, type: 'revision',
          a: ['Text mode (`"r"`, `"w"`) reads/writes **str**, performs platform newline translation (\\n ↔ \\r\\n). Binary mode (`"rb"`, `"wb"`) works with **bytes** — no translation; required for images/zip/any non-text file.'] },
        { q: 'What are the four steps of file handling in Python?', marks: 4, type: 'revision',
          a: ['(1) **Open** the file (`open()` → file object), (2) **Read/Write** (`read`, `readline`, `write`), (3) **Close** the file (`close()`), (4) prefer **`with open(...)`** which auto-closes even on exceptions.'] },
        { q: 'Write a program to count words, lines and characters in a text file.', marks: 6, type: 'program',
          a: ['```python\nwith open("note.txt") as f:\n    text = f.read()\nprint("chars:", len(text))\nprint("words:", len(text.split()))\nwith open("note.txt") as f:\n    print("lines:", len(f.readlines()))\n```'] },
        { q: 'How does re.search() differ from re.match() and re.findall()?', marks: 4, type: 'revision',
          a: ['`re.match()` matches **only at the start** of the string; `re.search()` matches **anywhere** (first occurrence); `re.findall()` returns a **list of ALL non-overlapping matches** (strings or tuples when groups exist) — usually what you want for extraction.'] },
        { q: 'Give three practical examples where regular expressions are used in real projects.', marks: 3, type: 'revision',
          a: ['(1) **Email/mobile validation** in forms (`^\\w+@\\w+\\.\\w+$`, `^[6-9]\\d{9}$`), (2) **log parsing** (extract timestamps/IPs), (3) **search-and-replace/refactoring** in editors, plus scraping cleanup and password-policy checks.'] }
      ]
      },
    /* ===== UNIT 5 ===== */
    {
      id: 'u5', no: 5, title: 'Frameworks — MVC & Django', hours: 6, module: 'C',
      topics: [
        {
          id: 'c3u5t1', title: 'MVC framework & introduction to Django',
          video: 'MVC model view controller Django introduction why django tutorial',
          body: [
            ['h', 'MVC (Model–View–Controller)'],
            ['ul', [
              '**Model** — data layer: classes/tables, business logic, database CRUD (the “what”).',
              '**View** — presentation layer: what the user sees (HTML/templates) — renders data.',
              '**Controller** — receives input (URLs, requests), interacts with Model, chooses the View (the “glue”).',
              'Separation of concerns → maintainable, testable, parallel development.'
            ]],
            ['h', 'Django'],
            ['ul', [
              'A **high-level Python web framework** — “batteries included”: ORM, admin, auth, forms, templating, security (CSRF, SQL-injection protection) out of the box.',
              'Follows **MTV** (Model-Template-View) — Django\'s variant of MVC: Template = view layer, View = controller logic.',
              'Why Django: rapid development, scalable (used by Instagram, Spotify), huge community, free.'
            ]],
            ['code', '# create & run a project\ndjango-admin startproject mysite\ncd mysite\npython manage.py runserver\n# then visit http://127.0.0.1:8000/'],
            ['kp', 'MVC = Model(data) + View(UI) + Controller(logic). Django uses **MTV** (Model–Template–View) — same idea, different names.'],
            ['exam', 'Jun 2022: “What is MVC? Explain each term”; Mar 2023: “steps of creating Django project and run it”.']
          ]
        },
        {
          id: 'c3u5t2', title: 'URLs & Templates: sending, displaying data, filters, base templates, static files',
          video: 'Django templates URL configuration static files template filters tutorial',
          body: [
            ['h', 'URLs'],
            ['ul', [
              '`urls.py` maps paths to view functions: `path("greet/", views.greet, name="greet")`.',
              'Path converters: `<int:id>`, `<str:name>`; `include()` for app-level URLs; `name=` enables `{% url %}` reverse lookups.'
            ]],
            ['h', 'Templates & sending data'],
            ['code', '# views.py\ndef greet(request):\n    name = request.GET.get("name", "guest")\n    return render(request, "greet.html", {"name": name, "items": [1,2,3]})\n\n# greet.html\n<h1>Hello {{ name }}</h1>\n{% for i in items %}<li>{{ i }}</li>{% endfor %}'],
            ['ul', [
              'Send data: third argument of `render()` = context dict; display with `{{ var }}`.',
              'Display object lists: `{% for obj in objects %} … {% endfor %}`.',
              '**Template filters** (pipes): `{{ name|upper }}`, `{{ list|length }}`, `{{ txt|truncatewords:10 }}` — “handle chains with filters”.',
              '**Base templates:** `{% extends "base.html" %}` + `{% block content %}{% endblock %}` — DRY layouts.',
              '**Static files:** `{% load static %}` then `{% static "css/style.css" %}` — CSS/JS/images served from `static/`.'
            ]],
            ['exam', 'Mar 2023 / Jun 2022: send data to template, display object lists, filters, base templates, static files — each is a short-note question.']
          ]
        },
        {
          id: 'c3u5t3', title: 'Django forms: HTML form, handling & validating data, model forms, widgets',
          video: 'Django forms HTML form validation model forms widgets tutorial',
          body: [
            ['ol', [
              '**Create an HTML form** in the template: `<form method="post">{% csrf_token %}<input name="q"></form>`.',
              '**Handle the data:** `request.POST.get("q")` in the view (GET forms use `request.GET`).',
              '**Create a Django Form class** (`forms.py`): `class ContactForm(forms.Form): name = forms.CharField(max_length=50)` — handles rendering, cleaning, validation.',
              '**Validate & manipulate:** `if form.is_valid(): data = form.cleaned_data` — built-in checks (required, max length, email format) with clean methods for custom rules.',
              '**Model forms:** `class Meta: model = Post; fields = "__all__"` — auto-generate a form from a model for create/edit.',
              '**Custom error messages & widgets:** `CharField(error_messages={"required": "Enter name"}, widget=forms.TextInput(attrs={"class":"inp"}))`.'
            ]],
            ['code', '# forms.py\nfrom django import forms\nclass StudentForm(forms.Form):\n    roll = forms.IntegerField(label="Roll no")\n    name = forms.CharField(max_length=40, required=True)\n\n# views.py\nif request.method == "POST":\n    f = StudentForm(request.POST)\n    if f.is_valid():\n        cd = f.cleaned_data\n        return render(request, "ok.html", {"roll": cd["roll"]})'],
            ['kp', 'Always include `{% csrf_token %}`; `is_valid()` → `cleaned_data`; `ModelForm` maps model fields to form fields automatically.'],
            ['exam', 'Full form lifecycle appears as 6-mark questions in Mar 2023 & Jun 2022 papers.']
          ]
        }
      ],
      pyq: [
        { q: 'What do you mean by MVC framework? Explain each term.', marks: 6, year: 'Jun 2022', type: 'subjective',
          a: [
            '**MVC** is an architectural pattern that separates an application into three interconnected layers:',
            '**Model** — represents data & business rules; manages database operations (e.g. Django model classes).',
            '**View** — the user interface/presentation; renders data for the browser (templates/HTML).',
            '**Controller** — receives user input from URLs/forms, updates the Model, selects the View — the coordinator.',
            'Benefits: parallel work, code reuse, easier testing and maintenance. Django implements this as **MTV** (Model–Template–View) where Template plays the View role and View plays the Controller role.'
          ] },
        { q: 'Write down the steps of creating a Django project and running it.', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '1. Install Django: `pip install django` (check with `django-admin --version`).',
            '2. Create project: `django-admin startproject mysite` → creates `manage.py` + `mysite/` (settings, urls, wsgi).',
            '3. `cd mysite` and create an app: `python manage.py startapp blog`.',
            '4. Register the app in `INSTALLED_APPS` in `settings.py`.',
            '5. Define URLs in `mysite/urls.py` (`include("blog.urls")`) and views/templates in the app.',
            '6. Migrate: `python manage.py migrate`.',
            '7. Run: `python manage.py runserver` → open `http://127.0.0.1:8000/`.'
          ] },
        { q: 'Is Django better than Flask? Justify.', marks: 4, year: 'Jun 2022', type: 'subjective',
          a: [
            'Neither is universally better — they serve different needs.',
            '**Django:** full-featured “batteries included” (ORM, admin, auth, forms), convention-over-configuration, ideal for large data-driven apps (e.g. e-commerce). Heavier, steeper initial learning.',
            '**Flask:** micro-framework — minimal core, freedom to choose libraries, great for small APIs/services and learning.',
            'Choose Django for rapid, structured, secure production web apps; Flask for lightweight/prototypes.'
          ] },
        { q: 'How do you insert a static file to a template in Django?', marks: 4, year: 'Jun 2022', type: 'short',
          a: ['1. Put files under `app/static/app/` (or project `static/`). 2. `{% load static %}` at top of the template. 3. Reference: `{% static "app/css/style.css" %}`, `{% static "app/js/main.js" %}`, `<img src="{% static \'img/logo.png\' %}">`. In settings, `STATIC_URL = "/static/"`. Use `{% static %}` (not hard-coded URLs) so paths work in production.'] },
        { q: 'What is Django? Why should you use Django? Explain URL and template creation.', marks: 6, year: 'Mar 2023 / Jun 2022', type: 'subjective',
          a: [
            '**Django** is a free, open-source **Python web framework** for building secure, scalable websites quickly — following the MTV pattern.',
            'Why: ORM (no raw SQL), built-in admin panel, authentication, forms/CSRF protection, templating, internationalisation, huge community.',
            '**URLs:** `urls.py` uses `path("route/", view, name="name")` to map web addresses to views; `include()` splits routes per app; `<type:var>` captures parameters.',
            '**Templates:** HTML files with `{{ variable }}` and `{% tag %}` syntax, rendered by `render(request, "page.html", context)`; inheritance via `{% extends %}` and blocks.'
          ] },
        { q: 'What is the difference between required and default argument? (Django form context)', marks: 3, year: 'Mar 2023', type: 'short',
          a: ['**Required argument:** must be provided — otherwise Python `TypeError` (or Django form field validation error “This field is required”). **Default argument:** given a fallback value in the signature so it may be omitted — the default is used instead.'] },
        { q: 'Explain the use of HTML form and Django form together (form handling flow).', marks: 6, type: 'revision',
          a: ['HTML form collects input (`method="post"`, `{% csrf_token %}`) → Django view receives `request.POST` → instantiate `Form(request.POST)` → `form.is_valid()` runs validators → `cleaned_data` gives clean values → save to model / render success. On invalid input, re-render the form with errors (`form.errors`) so the user can correct them.'] },
        { q: 'What is the purpose of cleaned_data and where is it available?', marks: 3, type: 'revision',
          a: ['`cleaned_data` is a dict of **validated, type-converted field values** available on a form **only after `is_valid()` returns True** — it guarantees safe, correctly-typed data (e.g. int rolled back from string input).'] }
      ],
      extra: [
        { q: 'Name two file built-in functions and give their syntax.', marks: 3, type: 'revision',
          a: ['`open(file, mode="r")` → file object; `file.close()` → releases resources. Also `f.readline()` / `f.writelines(list)`. Syntax: `f = open("data.txt", "w")` … `f.close()` or `with open("data.txt") as f:`.'] },
        { q: 'Is Django better than Flask? Give a balanced comparison.', marks: 4, type: 'revision',
          a: ['**Django:** batteries-included (ORM, admin, auth, forms), convention-over-configuration — better for full-featured production apps & teams. **Flask:** micro-framework, minimal core, freedom — better for small APIs, microservices and learning. “Better” depends on project size; both are mature.'] },
        { q: 'How can the ternary operator be used in Python? Give an example.', marks: 3, type: 'revision',
          a: ['Syntax: `value_if_true if condition else value_if_false`. Example: `grade = "Pass" if marks >= 40 else "Fail"`; nested: `"A" if m>=90 else "B" if m>=80 else "C"` — replaces small if-else blocks in one line.'] },
        { q: 'Write a Python program to check whether a number is a palindrome.', marks: 5, type: 'program',
          a: ['```python\nn = int(input("num: "))\ns = str(n)\nprint("Palindrome" if s == s[::-1] else "Not palindrome")\n# or numerically:\nr, t = 0, n\nwhile t:\n    r = r*10 + t%10\n    t //= 10\nprint("Palindrome" if r == n else "Not palindrome")\n```'] },
        { q: 'Explain different types of loops with suitable examples.', marks: 5, type: 'revision',
          a: ['**for** — iterate over a sequence: `for i in range(5): print(i)`; **while** — repeat while condition true: `while n>0: n-=1`; both support `break` (exit loop), `continue` (skip iteration), `else` (runs if no break). Python has no do-while.'] }
      ]
    }
  ]
};
