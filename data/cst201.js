/* CST201 — Computer Programming in C (Revised 2022 syllabus) */
window.CST201 = {
  code: 'CST201',
  title: 'Computer Programming',
  fullTitle: 'Computer Programming in C',
  credits: 2, hours: 30, category: 'Program Core (PC)',
  aim: [
    'To study the structured programming concept.',
    'To study Linear Data Structure.',
    'To study Looping and Branching.',
    'To study subscripted variables and user defined data types.',
    'To study user defined functions.',
    'To study pointers in depth.'
  ],
  outcomes: [
    'Computationally formulate basic problems and write code to execute them.',
    'Example-based learning: formulate a solution as a well-defined sequence of actions and express it in machine-readable form.',
    'Develop structured solutions to problems and implement them using computers.'
  ],
  refs: [
    'Programming in C — Reema Thareja, Oxford University Press',
    'Computer Fundamentals and Programming in C — Anita Goel & Ajay Mittal, Pearson',
    'Head First C — David Griffiths, SPD Publication',
    'C: Concepts & Programming — Bhusry, Wiley',
    'Programming in C — E. Balagurusamy, TMH',
    'Mastering C — Venugopal, TMH',
    'C Programming: Test Your Skills — Kamthane Ashok, Pearson'
  ],
  units: [
    /* ============ UNIT 1 ============ */
    {
      id: 'u1', no: 1, title: 'Basics of C', hours: 5, module: 'A',
      topics: [
        {
          id: 'c1u1t1', title: 'History of C, structured programming & files used in C',
          video: 'history of C language Dennis Ritchie features structured programming',
          body: [
            ['p', '**C** is a middle-level programming language developed in **1972 by Dennis Ritchie** at Bell Laboratories (USA), while building the UNIX operating system. It evolved from B language (by Ken Thompson), which evolved from BCPL. Because it combines the power of assembly language with the convenience of high-level languages, it is called a *middle-level language*.'],
            ['h', 'Why is C so popular? (Advantages of C / Structured Program)'],
            ['ul', [
              '**Simple & portable** — a C program written on one machine can run on another with little change.',
              '**Fast** — closely interacts with hardware; efficient memory usage via pointers.',
              '**Structured** — the program is divided into small, independent functions (modular approach), making it easy to write, test and debug.',
              '**Rich operator set** — 45+ operators including arithmetic, logical, bitwise, conditional.',
              '**Memory manipulation** — direct access to memory through pointers.',
              '**Extensible** — new data types and functions can be added easily.',
              '**Rich library** — large set of built-in (library) functions for I/O, string, math etc.'
            ]],
            ['h', 'Files used while developing a C program'],
            ['ul', [
              '**Source file (`.c`)** — contains the human-readable C code written by the programmer.',
              '**Header file (`.h`)** — contains declarations of library functions and macros (e.g. `stdio.h`, `stdlib.h`). Included with `#include`.',
              '**Object file (`.obj` / `.o`)** — produced by the *compiler* from the source file; contains machine code but is not yet executable.',
              '**Executable / binary file (`.exe`)** — produced by the *linker* after linking the object file with library code; this is the file the OS runs.'
            ]],
            ['p', '**Compilation flow:** `source.c → (preprocessor) → (compiler) → object.o → (linker) → a.exe`'],
            ['kp', 'C was developed by **Dennis Ritchie** in **1972** at **Bell Labs**; UNIX was written in C. C is a **middle-level** language.'],
            ['exam', 'Board favourite: “C is a (a) middle-level (b) high-level (c) low-level (d) none” — answer: **middle-level**. Also asked: developer name, year, and source→object→executable flow.']
          ]
        },
        {
          id: 'c1u1t2', title: 'Character set, tokens, constants, variables, keywords & data types',
          video: 'C language tokens keywords data types constants variables for beginners',
          body: [
            ['h', 'C character set & tokens'],
            ['p', 'The **character set** is the valid symbols the compiler understands: letters (A–Z, a–z), digits (0–9), special symbols (`+ - * / < > = ! ? , . ; : \' " # & | ~ % ( ) [ ] { } $ \\ @`), whitespace (space, tab, newline) and escape sequences (`\\n`, `\\t`, `\\0`, `\\b`, `\\r`, `\\\\`, `\\"`).'],
            ['p', 'A **token** is the smallest individual unit that the compiler recognizes. C has 5 types of tokens:'],
            ['ol', [
              '**Keywords** — reserved words with fixed meaning (`int`, `float`, `if`, `for`, `return`, `while`, `char`, `void`, `switch`, `case`, `default`, `break`, `continue`, `do`, `else`, `goto`, `auto`, `static`, `extern`, `register`, `sizeof`, `typedef`, `struct`, `union`, `enum`, `const`, `volatile`, `signed`, `unsigned`, `long`, `short`, `float`, `double`, `default`, `if`, `for` … total 32 keywords in standard C). A keyword cannot be used as a variable name.',
              '**Identifiers** — names given to variables, functions, arrays. Rules: must start with a letter or underscore (`_`), can contain letters, digits, underscores; **cannot be a keyword**; case-sensitive; no spaces or special symbols. Example: `sum`, `_count`, `total2`.',
              '**Constants (literals)** — fixed values: *integer* (`10`, `-5`, `012` octal, `0x1A` hex), *float* (`3.14`, `2.5e3`), *character* (`\'a\'`, `\'\\n\'`), *string* (`"Hello"`), and *symbolic constants* via `#define PI 3.14`.',
              '**Variables** — named memory locations that hold values which can change. Declared before use: `int marks;` `float avg;` `char grade;`',
              '**Operators & delimiters (punctuators)** — symbols that perform operations (`+`, `*`, `==`) or structure the program (`;`, `,`, `{}`, `()`).'
            ]],
            ['h', 'Data types in C'],
            ['table', {
              head: ['Data type', 'Size (typical)', 'Format specifier', 'Range / use'],
              rows: [
                ['`char`', '1 byte', '%c', '−128 to 127 (or 0–255)'],
                ['`int`', '2/4 bytes', '%d', '−32768 to 32767 (16-bit) / ±2 billion (32-bit)'],
                ['`float`', '4 bytes', '%f', '≈ ±3.4 × 10³⁸ (6–7 significant digits)'],
                ['`double`', '8 bytes', '%lf', '≈ ±1.7 × 10³⁰⁸ (15–16 digits)'],
                ['`long int`', '4 bytes', '%ld', 'large integers'],
                ['`unsigned int`', '4 bytes', '%u', '0 to 4294967295'],
                ['`void`', '—', '—', 'no value; used for functions returning nothing']
              ]
            }],
            ['p', '**Modifiers:** `signed`, `unsigned`, `short`, `long` extend the basic types. Example: `unsigned char`, `long double`.'],
            ['kp', 'Tokens = keywords + identifiers + constants + operators. A **variable name cannot start with a number** or special symbol. `sizeof(char)` = **1 byte** always.'],
            ['exam', 'Asked repeatedly (Dec 2019, Mar 2023, Jan 2024): “Which is NOT a valid variable name?”, “C keywords count = 32”, “size of int on 32-bit = 4 bytes”.']
          ]
        },
        {
          id: 'c1u1t3', title: 'C operators, precedence, associativity, type conversion & typecasting',
          video: 'C operators precedence associativity type conversion typecasting tutorial',
          body: [
            ['h', 'Operators in C'],
            ['ul', [
              '**Arithmetic:** `+  -  *  /  %` (modulus — only for integers; `5/2 = 2` integer division, `5%2 = 1`).',
              '**Relational:** `<  >  <=  >=  ==  !=` — result is 1 (true) or 0 (false).',
              '**Logical:** `&&` (AND), `||` (OR), `!` (NOT).',
              '**Assignment:** `=` , `+=  -=  *=  /=  %= `.',
              '**Increment / decrement:** `++` / `--` — *prefix* (`++a` → use then… actually increases then used) and *postfix* (`a++` → used then increased).',
              '**Ternary / conditional:** `cond ? x : y`.',
              '**Bitwise:** `& | ^ ~ << >>`.',
              '**Special:** `sizeof`, comma `,`, cast `(type)x`, member access `.` and `->`, address `&`, dereference `*`.'
            ]],
            ['h', 'Precedence (priority) & Associativity'],
            ['p', '**Precedence** decides *which operator is evaluated first* when two operators appear together. **Associativity** decides the *direction* of evaluation when operators have the same precedence (left-to-right `L→R` for most arithmetic; right-to-left `R→L` for assignment, ternary and unary operators).'],
            ['formula', '1. ()  →  2. unary ! ~ ++ -- + - * & sizeof  →  3. * / %  →  4. + -  →  5. << >>  →  6. < <= > >=  →  7. == !=  →  8. &  →  9. ^  →  10. |  →  11. &&  →  12. ||  →  13. ?:  →  14. = += -= …  →  15. ,'],
            ['p', 'Example — precedence: in `a + b * c`, `*` has higher precedence, so it is `a + (b*c)`. Example — associativity: in `a - b + c`, `-` and `+` have equal precedence and L→R associativity, so `(a-b)+c`. In `a = b = c`, `=` is R→L, so `a = (b = c)`.'],
            ['h', 'Type conversion (implicit) and Typecasting (explicit)'],
            ['ul', [
              '**Implicit conversion (type promotion):** when operands of different types are mixed, the *smaller* type is automatically converted to the *larger* type — `char → short → int → long → float → double`. Example: `int + float → float`.',
              '**Explicit typecasting:** programmer forces conversion with `(type)expression`. Example: `(float)5/2 = 2.500000` while `5/2 = 2`.',
              'Rule of thumb: *result of arithmetic between int and float is float; division of two ints is int.*'
            ]],
            ['code', '#include <stdio.h>\nint main() {\n    int a = 5, b = 2;\n    printf("int division: %d\\n", a/b);        // 2\n    printf("casted: %.2f\\n", (float)a/b);     // 2.50\n    printf("modulus: %d\\n", a%b);              // 1\n    printf("promoted: %.1f\\n", a + 2.5);       // 7.5 (int promoted to float)\n    return 0;\n}'],
            ['kp', 'Associativity = direction of evaluation for **equal-precedence** operators. `5/2 = 2` but `(float)5/2 = 2.5`. `%` works only on integers.'],
            ['exam', 'Dec 2017: “What do you mean by associativity property of an operator?” (2 marks). Also output questions on `#define SQUARE(n) n*n` — macro precedence traps.']
          ]
        },
        {
          id: 'c1u1t4', title: 'Formatted input & output (scanf / printf)',
          video: 'C formatted input output printf scanf format specifiers tutorial',
          body: [
            ['p', 'C provides **stream-oriented formatted I/O** in `<stdio.h>`.'],
            ['ul', [
              '**`printf(format, args…)`** — prints to *stdout* (screen). Format specifiers: `%d` int, `%f` float, `%c` char, `%s` string, `%ld` long, `%lf` double, `%u` unsigned, `%x` hex, `%o` octal.',
              '**Flags & width:** `%5d` (right aligned width 5), `%-5d` (left), `%05d` (leading zeros), `%.2f` (2 decimal places), `%+d` (show sign).',
              '**`scanf(format, &var…)`** — reads from *stdin* (keyboard). **Always give the address** of the variable: `scanf("%d", &n);` — forgetting `&` is the most common bug.',
              'Non-whitespace characters in the format string must match the input exactly (e.g. `scanf("%d,%d",&a,&b)` needs input like `4,7`).'
            ]],
            ['code', '#include <stdio.h>\nint main() {\n    int r; float p;\n    printf("Enter radius: ");\n    scanf("%d", &r);\n    p = 3.14f * r * r;\n    printf("Radius=%-4d Area=%8.2f\\n", r, p);\n    return 0;\n}'],
            ['p', '**Standard streams:** `stdin` (standard input — keyboard, used by scanf/gets), `stdout` (standard output — screen, printf/puts), `stderr` (standard error — used by perror/error messages).'],
            ['kp', '`scanf` needs **&address**; `printf` needs **value**. `gets()` reads a whole line (unsafe, removed in C11) vs `scanf("%s")` stops at whitespace.'],
            ['exam', 'PYQ (Dec 2017/2019): “Differentiate between gets() and scanf()”, “From which standard stream does a C program read data? → stdin”.']
          ]
        }
      ],
      pyq: [
        { q: 'What do you mean by associativity property of an operator? Explain with an example.', marks: 2, year: 'Dec 2017', type: 'subjective',
          a: ['**Associativity** defines the *direction* in which an expression is evaluated when two or more operators of the **same precedence** appear together.', 'If associativity is **left-to-right (L→R)**, the leftmost operator is evaluated first; if **right-to-left (R→L)**, the rightmost is evaluated first.', 'Example: `a - b + c` → `-` and `+` have equal precedence with L→R associativity, so it means `(a - b) + c`. Example of R→L: `a = b = c` means `a = (b = c)`. Most unary, assignment and ternary operators are R→L.'] },
        { q: 'Differentiate between if-else-if ladder and switch statement.', marks: 5, year: 'Dec 2017 / Dec 2019', type: 'subjective',
          a: [
            '| Basis | if-else-if ladder | switch |', 
            '1. **Testing:** checks a *series of conditions* (any relational/logical expression). `switch` tests *equality* of one variable/expressio n against constant values only.',
            '2. **Value type:** conditions can involve ranges (`if (m>90)`), floats and complex expressions. `switch` needs constant integral expressions (int/char/enum) — no ranges or floats.',
            '3. **Flow:** executes the first block whose condition is true and skips the rest. `switch` jumps directly to the matching `case` (or `default`).',
            '4. **Readability:** good when conditions are unrelated. `switch` is cleaner and faster when many equality checks are made on the same variable (e.g. menu-driven programs).',
            '5. **Fall-through:** `switch` cases fall through to the next case unless `break` is used; if-else has no fall-through.',
            '6. **Default:** `default` clause handles no-match; in if-else the final `else` does that.'
          ] },
        { q: 'Write a program to check whether a character entered through the keyboard is a vowel or consonant using switch case statement.', marks: 5, year: 'Dec 2017', type: 'program',
          a: [
            '```c\n#include <stdio.h>\n#include <ctype.h>\nint main() {\n    char ch;\n    printf("Enter a character: ");\n    scanf("%c", &ch);\n    ch = tolower(ch);\n    switch (ch) {\n        case \'a\': case \'e\': case \'i\': case \'o\': case \'u\':\n            printf("%c is a VOWEL\\n", ch); break;\n        default:\n            if (isalpha(ch)) printf("%c is a CONSONANT\\n", ch);\n            else printf("%c is NOT an alphabet\\n", ch);\n    }\n    return 0;\n}\n```',
            '**Discussion:** multiple labels (`case \'a\': case \'e\': …`) group all vowels to one block — a key use of switch. `tolower` converts uppercase vowels so both \'A\' and \'a\' match. The `default` branch first verifies the character is an alphabet before declaring it a consonant.'
          ] },
        { q: 'Differentiate between gets() and scanf().', marks: 5, year: 'Dec 2017 / Dec 2019', type: 'subjective',
          a: [
            '1. `gets()` reads a **whole line** including spaces until newline; `scanf("%s")` stops at the **first whitespace**.',
            '2. `gets()` needs only the buffer: `gets(str)`; `scanf()` needs `&` for non-string variables and a format string.',
            '3. `gets()` does **not** allow any format control (no width limit); `scanf()` controls width/precision (`%5d`).',
            '4. `gets()` is **unsafe** (buffer overflow — removed in C11); `scanf("%Ns")` can limit input size.',
            '5. `gets()` returns the string pointer; `scanf()` returns the number of items successfully read.'
          ] },
        { q: 'What is meant by type conversion and typecasting in C? Give examples.', marks: 4, year: 'Common (module A)', type: 'subjective',
          a: [
            '**Type conversion (implicit):** automatic conversion of one data type to another by the compiler, usually when operands of different types are combined in an expression. Smaller type → larger type: `char → short → int → long → float → double`. Example: `int i = 10; float f = i / 3;` → `f = 3.0` (int division first, then converted).',
            '**Typecasting (explicit):** the programmer forces a conversion using `(type)value`. Example: `(float)10/3 = 3.333333`. Useful to avoid truncation, e.g. average = `(float)sum/n`.'
          ] },
        { q: 'Differentiate between formal parameters and actual parameters.', marks: 3, year: 'Dec 2017', type: 'subjective',
          a: [
            '**Actual parameters (arguments):** the values/variables passed to the function **at the call site** — `sum(a, b)`.',
            '**Formal parameters:** the variables **declared in the function header** that receive those values — `int sum(int x, int y)`.',
            'Actual parameters belong to the calling function; formal parameters belong to the called function. Types and number of actual parameters must match the formals (unless defaults/variadic are used).'
          ] },
        { q: 'Explain different storage classes supported in C with their features.', marks: 6, year: 'Dec 2019 / Jan 2024', type: 'subjective',
          a: [
            'Storage class decides **scope** (where the variable is visible), **lifetime** (how long it exists in memory) and **initial value** of a variable.',
            '1. **`auto`** — default for local variables; scope = inside the block; lifetime = block execution; initial value = garbage; memory = stack.',
            '2. **`static` (local)** — scope = inside the block, but lifetime = whole program, so the value **persists between function calls**; initial value = 0.',
            '3. **`extern`** — default for global variables; scope = whole program (declared in another file/block); lifetime = program run; initial value = 0; used to share variables across functions/files.',
            '4. **`register`** — requests storage in a **CPU register** for faster access; address cannot be taken with `&`; scope/lifetime like auto; only a few variables can be register.'
          ] },
        { q: 'What is prototype declaration of a function? Why is it needed?', marks: 3, year: 'Dec 2017 / Jun 2022', type: 'subjective',
          a: [
            'A **function prototype** (declaration) is a statement that declares the function\'s **name, return type and parameter list** *before* it is used, ending with a semicolon: `int add(int, int);`',
            'Needs: (i) the compiler can **type-check** arguments and return value, catching errors early; (ii) the function can be defined **anywhere** (even after main / in another file); (iii) default promotions of arguments can be applied correctly.'
          ] },
        { q: 'Write a recursive function to get GCD of two numbers.', marks: 5, year: 'Dec 2017', type: 'program',
          a: [
            'Based on **Euclid\'s algorithm**: gcd(a, b) = gcd(b, a mod b), and gcd(a, 0) = a.',
            '```c\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n/* call: printf("%d", gcd(48, 18)); -> 6 */\n```',
            '**Trace:** gcd(48,18) → gcd(18,12) → gcd(12,6) → gcd(6,0) → 6.'
          ] },
        { q: 'C is a middle-level language — justify. Also list characteristics of C.', marks: 5, year: 'Jun 2022 / Dec 2017', type: 'subjective',
          a: [
            'C is called **middle-level** because it bridges high-level and low-level languages: it has the abstraction of high-level languages (functions, loops, structured keywords) **and** the power of low-level languages (bitwise operators, pointers, direct memory/register access, bit-level manipulation).',
            'Characteristics: simple & compact (~32 keywords), fast & efficient, portable, rich operator set, structured/modular, rich library, direct memory access via pointers, extensible, and it supports both system programming and application programming.'
          ] },
        { q: 'What do you mean by scope and lifetime of a variable?', marks: 5, year: 'Dec 2017', type: 'subjective',
          a: [
            '**Scope** = the *region of source code* where a variable is visible/accessible by its name. **Lifetime** = the *period during which the variable occupies memory*.',
            'A local (auto) variable has scope inside its block and lifetime limited to block execution — after that its memory is freed (value lost). A `static` local keeps its value for the whole program though its scope stays inside the block. A global/`extern` variable has program-wide scope and program lifetime. `register` behaves like auto but lives in CPU register while in scope.'
          ] },
        { q: 'What is a syntax error? What do you mean by debugging?', marks: 2, year: 'Jun 2022', type: 'short',
          a: [
            '**Syntax error:** violation of the language\'s grammar rules (missing semicolon, unmatched brace, wrong keyword) — detected by the **compiler**, program does not run.',
            '**Debugging:** the process of *finding and removing* errors (bugs) from a program — by reading code, using printf debugging, dry runs (trace tables) and debugger tools.'
          ] }
      ],
      extra: [
        { q: 'Write short notes: (a) keyword vs identifier (b) escape sequences', marks: 4, type: 'revision',
          a: ['(a) A **keyword** is a reserved word with a fixed predefined meaning (`int`, `for`) and cannot be redefined; an **identifier** is a user-defined name for variables/functions/classes which must follow naming rules and must not be a keyword.', '(b) **Escape sequences** are special character combos starting with `\\` interpreted specially: `\\n` newline, `\\t` tab, `\\0` null, `\\b` backspace, `\\r` carriage return, `\\\\"` double quote, `\\\\` backslash. Used inside string/char literals for formatting.'] },
        { q: 'Evaluate: (i) 17/5 (ii) 17%5 (iii) 17.0/5 (iv) (int)7.9', marks: 4, type: 'revision',
          a: ['(i) `17/5` → **3** (integer division truncates). (ii) `17%5` → **2** (remainder). (iii) `17.0/5` → **3.4** (float operand promotes result). (iv) `(int)7.9` → **7** (explicit cast truncates the decimal part).'] },
        { q: 'Why should we avoid the goto statement?', marks: 4, year: 'Mar 2021 / Jun 2022', type: 'revision',
          a: ['`goto` creates **unconditional jumps** leading to *spaghetti code* — the flow becomes hard to follow, test and maintain. It makes structured programming (loops, functions) ineffective, increases bug chances, and hinders readability. Loops (`for/while`) and `break/continue` achieve the same control in a structured way. (It is still allowed in C for exiting nested loops in special cases.)'] },
        { q: 'Differentiate between compiler and interpreter.', marks: 4, year: 'Jun 2022', type: 'revision',
          a: ['A **compiler** translates the *entire* source program into machine code in one pass (object file) before execution — faster execution, errors listed together (e.g. C, C++, Java bytecode). An **interpreter** translates and executes *line-by-line*, stopping at the first error — slower but easier to debug interactively (e.g. Python, early BASIC). C uses a compiler; Python uses an interpreter.'] },
        { q: 'Differentiate between = (assignment) and == (equality).', marks: 2, year: 'Jun 2022', type: 'revision',
          a: ['`=` is the **assignment operator** — stores the right-hand value into the left-hand variable; it evaluates to the assigned value. `==` is the **relational (equality) operator** — compares two values and yields 1 (true) or 0 (false); it cannot be used to assign. Common bug: `if (x = 5)` assigns 5 (always true) instead of comparing.'] },
        { q: 'What are macros? What is a preprocessor directive?', marks: 4, year: 'Dec 2019 / Jun 2022', type: 'revision',
          a: ['A **preprocessor directive** is a line beginning with `#` handled by the preprocessor *before* compilation — `#include`, `#define`, `#ifdef`, `#pragma`.', 'A **macro** is a symbolic name defined by `#define NAME replacement`; the preprocessor textually replaces every occurrence of NAME with the replacement. Function-like macros: `#define SQUARE(n) ((n)*(n))`. Advantage: no function-call overhead; danger: no type checking and precedence traps (always parenthesize parameters).'] },
        { q: 'How many functions can a C program contain? What is the job of the linker?', marks: 3, type: 'revision',
          a: ['There is **no limit** to the number of functions in a C program (only memory limits). The **linker** combines the object file produced by the compiler with the object/library files of library functions (`printf`, `scanf`…) and resolves external references to produce a single **executable file**.'] },
        { q: 'Write the difference between source code and object code.', marks: 2, year: 'Jun 2022', type: 'revision',
          a: ['**Source code** is the human-readable program written in C (`main.c`) using English-like statements. **Object code** is the machine-readable (binary) code generated by the compiler from the source file (`.obj`), which still contains unresolved references to library functions until the linker produces the executable.'] }
      ]
    },
    /* ============ UNIT 2 ============ */
    {
      id: 'u2', no: 2, title: 'Decision Control and Looping Statements', hours: 5, module: 'A',
      topics: [
        {
          id: 'c1u2t1', title: 'Decision making: if, if-else, else-if ladder, nested if-else',
          video: 'C if else else if ladder nested if decision making with examples',
          body: [
            ['p', 'Decision control lets the program choose between alternative paths based on a **condition** (expression that is true ≠ 0 or false = 0).'],
            ['ul', [
              '**`if`** — executes the block only when the condition is true: `if (marks >= 40) printf("Pass");`',
              '**`if-else`** — two alternative blocks: true-branch and false-branch.',
              '**`else-if` ladder** — tests a sequence of conditions in order; the *first true* branch executes and the rest are skipped. Ends with optional `else` as default.',
              '**Nested if-else** — an `if` inside another `if`/`else`, used for multi-level decisions (e.g. pass class with distinction based on marks).'
            ]],
            ['code', '#include <stdio.h>\nint main() {\n    int m;\n    printf("Enter marks: "); scanf("%d", &m);\n    if (m < 0 || m > 100)      printf("Invalid");\n    else if (m >= 90)           printf("Distinction (A+)");\n    else if (m >= 75)           printf("First class (A)");\n    else if (m >= 60)           printf("Second class (B)");\n    else if (m >= 40)           printf("Pass (C)");\n    else                        printf("Fail (F)");\n    return 0;\n}'],
            ['kp', 'In `if (x = 5)` the assignment result (5 ≠ 0) is always **true** — use `==` for comparison. Always use braces `{}` with `if` to avoid dangling-else bugs.'],
            ['exam', 'Board asks: “write a menu program using switch”, “grade calculation using else-if ladder”, and MCQs like “break exits from … a for loop”.']
          ]
        },
        {
          id: 'c1u2t2', title: 'Switch-case statement & applications; goto — types and drawbacks',
          video: 'C switch case statement break continue goto statement tutorial',
          body: [
            ['h', 'switch-case'],
            ['code', 'switch (expression) {        // expression: int / char / enum\n    case const1: statements; break;\n    case const2: statements; break;\n    default:     statements;   // optional, handles no match\n}'],
            ['ul', [
              'The expression is evaluated once and compared with each `case` constant.',
              '`break` stops fall-through to the next case; without it execution *falls through* (useful when several cases share code).',
              '`default` executes when no case matches — can appear anywhere (conventionally last).',
              'Cannot use ranges or float conditions; duplicate case values are an error.'
            ]],
            ['h', 'goto — conditional & unconditional jump'],
            ['ul', [
              '**Unconditional `goto label;`** jumps directly to `label:` anywhere in the same function.',
              'It can *simulate* loops (`loop:` … `if (i<n) goto loop;`) and exit nested loops.',
              '**Drawbacks:** breaks structured programming, causes *spaghetti code*, makes control flow hard to follow/debug, reduces readability and maintainability — **avoid goto** in normal programs.'
            ]],
            ['exam', 'Dec 2017: “conditional and unconditional goto and its drawbacks” (part of 6-mark question). Jun 2022 Group C: “Why goto should be avoided”.']
          ]
        },
        {
          id: 'c1u2t3', title: 'Loops: while, do-while, for — entry vs exit controlled, nested loops',
          video: 'C loops while do while for entry controlled exit controlled nested loops',
          body: [
            ['p', 'A **loop** repeatedly executes a block until a condition fails.'],
            ['ul', [
              '**`for(init; condition; update)`** — best when the number of iterations is known. `for(i=1;i<=10;i++)`.',
              '**`while(cond)`** — **entry-controlled**: the condition is checked *before* each iteration; the body may execute **zero times**. Best when iterations are not known in advance (e.g. read until sentinel).',
              '**`do-while(body; cond;);`** — **exit-controlled**: the condition is checked *after* the body, so it runs **at least once**. Useful for menus that must display at least once.'
            ]],
            ['h', 'Entry-controlled vs Exit-controlled'],
            ['ul', [
              'Entry-controlled (`while`, `for`): test first, then execute → body may be skipped entirely.',
              'Exit-controlled (`do-while`): execute first, then test → guaranteed at least one execution.',
              'Both are infinite-loop capable with `while(1)` / `for(;;)`.'
            ]],
            ['h', 'Loop control: break, continue, nested loops'],
            ['ul', [
              '`break` — **immediately terminates** the innermost loop (or switch) and control goes after the loop.',
              '`continue` — skips the *rest of the current iteration* and jumps to the loop\'s update/test.',
              '`for(;;)` with no condition = infinite loop; use `break` to exit.',
              '**Nested loops** — a loop inside a loop (used for patterns, matrices, tables): outer loop controls rows, inner loop controls columns.'
            ]],
            ['code', '#include <stdio.h>\nint main() {\n    // number triangle pattern\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= i; j++) printf("%d ", j);\n        printf("\\n");\n    }\n    // do-while: menu runs at least once\n    int ch;\n    do {\n        printf("1. Add 2. Quit: "); scanf("%d", &ch);\n        if (ch == 1) printf("chosen add\\n");\n    } while (ch != 2);\n    return 0;\n}'],
            ['kp', '`while` = entry controlled (0+ times), `do-while` = exit controlled (**at least once**). `break` exits the loop; `continue` skips one iteration.'],
            ['exam', 'Dec 2017: “difference between while and do-while with example” (5 marks); “nested loop and infinite loop”. Mar 2021: “at least three differences between entry and exit controlled loops”.']
          ]
        }
      ],
      pyq: [
        { q: 'What is the difference between while loop and do-while loop? Explain with example.', marks: 5, year: 'Dec 2017', type: 'subjective',
          a: [
            '1. **Control type:** `while` is **entry-controlled** — condition tested *before* entering the body; `do-while` is **exit-controlled** — condition tested *after* executing the body.',
            '2. **Minimum executions:** while body may run **zero times**; do-while body runs **at least once** even if the condition is false initially.',
            '3. **Syntax:** `while (cond) { body; }` vs `do { body; } while (cond);` — note the `;` after while in do-while.',
            '4. **Use case:** while is used when the loop may not need to run (e.g. reading until EOF); do-while suits menus/prompts that must appear at least once.',
            'Example: with `i = 10; while (i < 5) prints nothing; do-while prints once.'
          ] },
        { q: 'Explain break and continue statements with an example.', marks: 5, year: 'Dec 2018', type: 'subjective',
          a: [
            '`break` immediately **terminates** the innermost loop/switch; control transfers to the statement following the loop. Used to exit early (e.g. stop when a sentinel value is entered).',
            '`continue` **skips the remaining statements of the current iteration** and jumps to the loop\'s update/test — the loop keeps running.',
            '```c\nfor (i = 1; i <= 10; i++) {\n    if (i == 5) continue;   // skips printing 5\n    if (i == 8) break;      // stops completely at 8\n    printf("%d ", i);        // prints 1 2 3 4 6 7\n}\n```'
          ] },
        { q: 'What are nested loop and infinite loop? Write a program to find power of a number using loop.', marks: 6, year: 'Dec 2019', type: 'program',
          a: [
            '**Nested loop:** a loop inside another loop — the inner loop completes all iterations for each iteration of the outer loop (used for patterns/2-D arrays).',
            '**Infinite loop:** a loop whose condition never becomes false (e.g. `while(1)`, `for(;;)`), running until broken by `break`/exit.',
            '```c\n#include <stdio.h>\nint main() {\n    int b, e, p = 1;\n    printf("base exp: "); scanf("%d %d", &b, &e);\n    for (int i = 1; i <= e; i++) p *= b;\n    printf("%d^%d = %d\\n", b, e, p);\n    return 0;\n}\n```'
          ] },
        { q: 'What is goto statement and why should it be avoided?', marks: 5, year: 'Dec 2017', type: 'subjective',
          a: [
            '`goto label;` transfers control **unconditionally** to the statement marked `label:` in the same function — an unconditional jump.',
            'It should be avoided because: (i) it produces **spaghetti code** — tangled, unreadable control flow; (ii) makes testing/debugging/maintenance difficult; (iii) defeats structured programming constructs (loops, functions, selection); (iv) increases the chance of bugs and uninitialized-variable issues.',
            'Structured alternatives: `break`/`continue` for early exit/skip, functions for repetition of code.'
          ] },
        { q: 'Write a program to print the pattern using nested loop:\n1\n12\n123\n1234\n12345', marks: 4, year: 'Dec 2018', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= i; j++) printf("%d", j);\n        printf("\\n");\n    }\n    return 0;\n}\n```', '**Discussion:** outer loop controls the number of rows (`i` = 1…5); inner loop prints columns `1…i`, so each row prints one more number. Time complexity O(n²).'] },
        { q: 'Write a program to find all prime numbers within a given range (lower & upper from keyboard).', marks: 6, year: 'Mar 2021 / Jan 2024', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    int lo, hi, i, j, prime;\n    printf("lower upper: "); scanf("%d %d", &lo, &hi);\n    for (i = lo; i <= hi; i++) {\n        prime = 1;\n        if (i < 2) prime = 0;\n        for (j = 2; j * j <= i; j++)\n            if (i % j == 0) { prime = 0; break; }\n        if (prime) printf("%d ", i);\n    }\n    return 0;\n}\n```', 'Inner loop tests divisibility only up to √i → complexity O(range × √n). Handle i < 2 separately.'] },
        { q: 'Write a program to find the sum of the series 1 + (1+2) + (1+2+3) + … up to n terms.', marks: 6, year: 'Mar 2021', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    int n, i, j, term, sum = 0;\n    printf("n = "); scanf("%d", &n);\n    for (i = 1; i <= n; i++) {\n        term = 0;\n        for (j = 1; j <= i; j++) term += j;   // 1+2+...+i\n        sum += term;\n    }\n    printf("sum = %d\\n", sum);\n    return 0;\n}\n```', 'Efficient form: term(i) = i(i+1)/2, so sum = Σ i(i+1)/2 = n(n+1)(n+2)/6 — can be computed in O(1).'] },
        { q: 'Differentiate between i++ and ++i with proper example.', marks: 5, year: 'Dec 2018', type: 'subjective',
          a: [
            '**`i++` (postfix):** the *current* value of `i` is used in the expression first, and **then** `i` is incremented by 1.',
            '**`++i` (prefix):** `i` is incremented first, and **then** the new value is used.',
            'Example: `int i = 5; a = i++;` → `a = 5`, `i = 6`. `int i = 5; b = ++i;` → `b = 6`, `i = 6`.',
            'In a standalone statement both give the same final value of `i`; the difference appears only when the value is used inside a larger expression.'
          ] },
        { q: 'Write a program to check if a number is divisible by 5 and if not, print its square (menu/switch usage).', marks: 4, year: 'Mar 2024', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    int n;\n    printf("n = "); scanf("%d", &n);\n    if (n % 5 == 0) printf("%d is divisible by 5\\n", n);\n    else             printf("square = %d\\n", n * n);\n    return 0;\n}\n```', 'Alternatively with switch: `switch (n % 5) { case 0: …; default: … }` — demonstrates using switch for equality-based branching.'] }
      ],
      extra: [
        { q: 'Write a program to display the menu: 1. ADD 2. SUBTRACT 3. MULTIPLY 4. DIVIDE using switch case.', marks: 6, type: 'revision',
          a: ['```c\n#include <stdio.h>\nint main() {\n    int a, b, ch;\n    printf("a b: "); scanf("%d %d", &a, &b);\n    printf("1.ADD 2.SUB 3.MUL 4.DIV: "); scanf("%d", &ch);\n    switch (ch) {\n        case 1: printf("%d", a + b); break;\n        case 2: printf("%d", a - b); break;\n        case 3: printf("%d", a * b); break;\n        case 4: if (b) printf("%.2f", (float)a / b);\n                else printf("division by zero"); break;\n        default: printf("invalid choice");\n    }\n    return 0;\n}\n```'] },
        { q: 'Find GCD and LCM of two integers using loops.', marks: 6, type: 'revision',
          a: ['```c\nint gcd(int a, int b){ while(b){int t=a%b; a=b; b=t;} return a; }\n/* LCM = (a*b)/gcd(a,b) — watch overflow; use (a/gcd)*b */\n```', 'GCD by repeated subtraction/modulo (Euclid); LCM formula uses the GCD so both are obtained in O(log min(a,b)).'] },
        { q: 'Generate Pascal\'s triangle for n rows.', marks: 6, type: 'revision',
          a: ['Each row `i` has `i+1` values where value = C(i,j) = i!/(j!(i-j)!), computed as `val = val * (i - j + 1) / j;`. Nested loops: outer for rows, inner for columns printing `val`. Row 0 prints 1; row 4 → 1 4 6 4 1.'] },
        { q: 'Find all Armstrong numbers between 100 and 1000.', marks: 5, year: 'Dec 2018 / Jan 2024', type: 'revision',
          a: ['An Armstrong (narcissistic) number of 3 digits satisfies `abc = a³+b³+c³` (e.g. 153, 370, 371, 407). Loop n from 100–999, extract digits with `%10` and `/10`, sum cubes, compare with n.'] },
        { q: 'What will happen if the condition of a for loop is always true and there is no break?', marks: 2, type: 'revision',
          a: ['The loop becomes an **infinite loop** — it keeps executing until the program is terminated externally (Ctrl+C) or an internal `break`/`exit()` is hit. `for(;;)` is the classic infinite-loop syntax.'] },
        { q: 'Write a program to display spellings of numbers 1–10 on entry.', marks: 5, type: 'revision',
          a: ['Use `switch (n)` with `case 1: printf("One"); break;` … `case 10: printf("Ten"); break; default: printf("Out of range");` — classic application of switch on an integer.'] }
      ]
    },
    /* ============ UNIT 3 ============ */
    {
      id: 'u3', no: 3, title: 'Subscripted Variables / Arrays & Strings', hours: 7, module: 'B',
      topics: [
        {
          id: 'c1u3t1', title: 'Arrays: declaration, initialization, 1-D, 2-D & multidimensional',
          video: 'C arrays one dimensional two dimensional declaration initialization tutorial',
          body: [
            ['p', 'An **array** is a *collection of elements of the same data type* stored in **contiguous memory** locations, accessed by an index (subscript) starting from **0**. It is a derived/static data structure.'],
            ['ul', [
              '**Advantages:** logical grouping of related data, random access in O(1) via `base + index*size`, easier loops for processing, memory-efficient for homogeneous data.',
              '**Declaration:** `int marks[50];` `float a[10];` `char name[20];`',
              '**Initialization:** `int a[5] = {10,20,30,40,50};` — if size omitted, compiler takes number of initializers: `int a[] = {1,2,3};`. Remaining elements are 0.',
              '**Access:** `a[i]` is equivalent to `*(a + i)` — array name behaves as a constant pointer to the first element.'
            ]],
            ['h', 'Two-dimensional arrays (matrices)'],
            ['p', '`int m[3][4];` — 3 rows × 4 columns = 12 elements. Declaration with init: `int m[2][3] = {{1,2,3},{4,5,6}};`. Traversal uses nested loops: `for(i) for(j) scanf("%d", &m[i][j]);`.'],
            ['h', 'Memory representation'],
            ['ul', [
              '**Row-major order (C):** elements stored row by row — `m[i][j]` at `base + (i*cols + j)*size`.',
              'Multi-dimensional arrays beyond 2-D are conceptually arrays of arrays (idea only in syllabus).'
            ]],
            ['kp', 'Array index starts at **0**; `arr[] = {1,2,5,7,9}` → `sizeof(arr[3])` = size of one int (4) — note PYQ variants ask `sizeof(arr)` (20) vs `sizeof(arr[3])`.'],
            ['exam', 'Repeated MCQ: “array is a collection of the same data type placed next to each other in memory”; “int arr[5][5] holds 25 elements”.']
          ]
        },
        {
          id: 'c1u3t2', title: 'Strings & string handling functions (strlen, strcpy, strcat, strcmp)',
          video: 'C string handling functions strlen strcpy strcat strcmp examples',
          body: [
            ['p', 'A **string** is an array of `char` terminated by the **null character `\'\\0\'`** (ASCII 0). `"Hello"` occupies 6 bytes (5 chars + `\\0`). String literals are stored in read-only memory.'],
            ['code', '#include <stdio.h>\n#include <string.h>\nint main() {\n    char s1[20] = "Hello", s2[20] = "World";\n    printf("%d\\n", strlen(s1));        // 5  (counts up to \\0, excludes it)\n    strcat(s1, " ");                   // append: s1 = "Hello "\n    strcat(s1, s2);                    // s1 = "Hello World"\n    char s3[20];\n    strcpy(s3, s1);                    // copy s1 into s3\n    printf("%d\\n", strcmp(s1, s3));     // 0 (equal)\n    printf("%d\\n", strcmp("apple", "banana")); // negative (\'a\'<\'b\')\n    return 0;\n}'],
            ['ul', [
              '`strlen(s)` — length **excluding** `\\0`.',
              '`strcpy(dest, src)` — copies src (with `\\0`) into dest; dest must be large enough.',
              '`strcat(dest, src)` — concatenates src at the end of dest (both must be large enough).',
              '`strcmp(a, b)` — lexicographic compare: returns **0** if equal, **<0** if a<b, **>0** if a>b. It compares ASCII values character by character.',
              'All from `<string.h>` (older code uses `string.h` vs `strings.h`).'
            ]],
            ['h', 'String operations (syllabus applications)'],
            ['ul', [
              '**Extract substring from left/middle/right:** loop and copy a slice into a new buffer.',
              '**Replace characters/string:** scan and overwrite matching positions.',
              '**Concatenate two strings:** `strcat` or manual loop until `\\0`.'
            ]],
            ['code', '/* reverse a string without string.h */\nvoid reverse(char s[]) {\n    int i = 0, j = strlen(s) - 1, t;\n    while (i < j) { t = s[i]; s[i] = s[j]; s[j] = t; i++; j--; }\n}'],
            ['kp', 'String ends with **`\\0`**. `strlen("HELLO") = 5`. `strcmp` returns 0 for equality — **not** a boolean 1/0. ASCII of \'a\'–\'z\' is 97–123, \'A\'–\'Z\' is 65–90.'],
            ['exam', 'MCQ (Dec 2017/2021): “A string is terminated by (a) \\0 …” and “ASCII a–z ranges 97–123”; program: palindrome without string.h (repeatedly asked).']
          ]
        },
        {
          id: 'c1u3t3', title: 'Applications: palindrome, substring extraction, abbreviations, matrix operations',
          video: 'C program string palindrome check matrix multiplication 2D array tutorial',
          body: [
            ['h', 'Classic programs (frequently asked)'],
            ['code', '/* 1. palindrome check without string.h */\nint isPalindrome(char s[]) {\n    int i = 0, j = 0;\n    while (s[j]) j++;          // find length\n    j--;\n    while (i < j) {\n        if (s[i] != s[j]) return 0;\n        i++; j--;\n    }\n    return 1;\n}'],
            ['code', '/* 2. matrix multiplication  A(2x2) * B(2x2) */\nfor (i = 0; i < 2; i++)\n  for (j = 0; j < 2; j++) {\n    c[i][j] = 0;\n    for (k = 0; k < 2; k++) c[i][j] += a[i][k] * b[k][j];\n  }'],
            ['ul', [
              '**Vowels/consonants count:** traverse the string, `switch` on `tolower(ch)` with cases \'a\',\'e\',\'i\',\'o\',\'u\', default checking `isalpha`.',
              '**Abbreviation of multiword string:** split on spaces, take first char of each word, join with \'.\' — `SWAPAN KUMAR SEN → S.K.S.` (asked Mar 2021).',
              '**Replace a substring:** locate start index, shift the tail, splice the new text.',
              '**2-D matrix addition/subtraction:** element-wise `c[i][j] = a[i][j] ± b[i][j]` with bounds check on dimensions.'
            ]],
            ['exam', 'Mar 2021 (6 marks): “express any multiword string into its abbreviated form separated by a dot”. Mar 2024: “check identity matrix”.']
          ]
        }
      ],
      pyq: [
        { q: 'How is a two-dimensional array represented in memory?', marks: 5, year: 'Dec 2017', type: 'subjective',
          a: [
            'A 2-D array is stored in **row-major order** in C: all elements of row 0 first, then row 1, and so on — as a single contiguous block of `rows × cols × size` bytes.',
            'Address of `a[i][j] = base_address + (i × ncols + j) × sizeof(element)`.',
            'Example: `int a[2][3]` with base 1000 stores: a[0][0]=1000, a[0][1]=1002, a[0][2]=1004, a[1][0]=1006 … (assuming 2-byte int). Conceptually it is an array of row-arrays.'
          ] },
        { q: 'Differentiate between character and string.', marks: 4, year: 'Dec 2018', type: 'subjective',
          a: [
            '1. A **character** is a single symbol stored in one `char` variable (`char c = \'A\'`); a **string** is a sequence of characters stored as a `char` array ending with `\\0`.',
            '2. Character uses `%c`; strings use `%s`.',
            '3. Character size = 1 byte; string size = number of chars + 1 (for `\\0`).',
            '4. A character constant is in single quotes `\'A\'`; a string literal is in double quotes `"A"` — the latter is actually `\'A\' + \\0`.'
          ] },
        { q: 'Write a program to enter a string and check if it is palindrome without using string.h.', marks: 7, year: 'Dec 2018', type: 'program',
          a: [
            '```c\n#include <stdio.h>\nint main() {\n    char s[100];\n    int i = 0, j = 0, pal = 1;\n    printf("Enter string: ");\n    gets(s);\n    while (s[j] != \'\\0\') j++;   // length\n    j--;\n    while (i < j) {\n        if (s[i] != s[j]) { pal = 0; break; }\n        i++; j--;\n    }\n    printf(pal ? "PALINDROME" : "NOT a palindrome");\n    return 0;\n}\n```',
            'Two pointers start at both ends and move inward comparing characters — O(n) time, O(1) extra space.'
          ] },
        { q: 'Write C programs to implement (i) strcpy() (ii) strlen() library functions yourself.', marks: 6, year: 'Mar 2021', type: 'program',
          a: [
            '```c\nint my_strlen(char s[]) {\n    int n = 0; while (s[n] != \'\\0\') n++; return n;\n}\nvoid my_strcpy(char d[], char s[]) {\n    int i = 0;\n    while ((d[i] = s[i]) != \'\\0\') i++;   // copies \\0 too\n}\n```',
            'Discussion: both loop until the null terminator; `strcpy` must copy the `\\0` so the destination is properly terminated; destination must have enough space.'
          ] },
        { q: 'Write a program to create a 2-D array, find the greatest and smallest integers with their locations.', marks: 6, year: 'Mar 2021', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    int a[3][3], i, j, max, min, ri=0, ci=0;\n    for (i=0;i<3;i++) for (j=0;j<3;j++) scanf("%d", &a[i][j]);\n    max = min = a[0][0];\n    for (i=0;i<3;i++) for (j=0;j<3;j++) {\n        if (a[i][j] > max) { max = a[i][j]; ri=i; ci=j; }\n        if (a[i][j] < min) { min = a[i][j]; /* track similarly */ }\n    }\n    printf("max %d at [%d][%d]", max, ri, ci);\n    return 0;\n}\n```'] },
        { q: 'What do you mean by null character? Describe its uses in string manipulation.', marks: 4, year: 'Mar 2021', type: 'subjective',
          a: [
            'The **null character `\'\\0\'`** (ASCII 0) marks the **end of a string**; it is appended automatically after string literals.',
            'Uses: (i) strings functions (`strlen`, `strcpy`) rely on it to know where to stop; (ii) detecting end during manual traversal `while(s[i])`; (iii) separating strings in arrays of strings; (iv) prevents functions from reading past the string into garbage memory.'
          ] },
        { q: 'Differentiate between array within a structure and array of structure. Is it possible to create an array of structures? Explain with example.', marks: 6, year: 'Dec 2018 / Mar 2021', type: 'subjective',
          a: [
            '**Array within a structure:** a structure *contains* an array as one of its members — e.g. `struct student { int marks[3]; };` (one student, 3 subject marks).',
            '**Array of structures:** an array whose elements are structures — e.g. `struct student s[50];` (50 students, each with full members).',
            'Yes — arrays of structures are common (marks databases, record lists). Access like `s[i].name`, `s[i].marks[j]`.'
          ] }
      ],
      extra: [
        { q: 'What are the advantages of arrays over normal variables? Any limitations?', marks: 4, type: 'revision',
          a: ['Advantages: single name for many related values, random access O(1), easy traversal with loops, cache-friendly contiguous storage, less code. Limitations: **fixed size** (compile-time), homogeneous elements only, costly insert/delete in the middle (shifting), no bounds checking → possible buffer overflow.'] },
        { q: 'Write a program to count vowels and consonants in a string.', marks: 5, type: 'revision',
          a: ['Traverse the string; `ch = tolower(s[i])`; if `ch` is a letter, check `ch==\'a\'||…\'u\'` → vowel++, else consonant++. Ignore non-alphabets. Print both counts.'] },
        { q: 'Write a program to replace a specific character by another in a multiword string.', marks: 5, type: 'revision',
          a: ['Loop through the string; whenever `s[i] == old`, assign `s[i] = new`. For substring replacement, find the first occurrence index, shift remaining characters right by the length difference, then splice in the new substring.'] },
        { q: 'How do you extract a substring from the middle of a string? Write logic.', marks: 5, type: 'revision',
          a: ['Given string `s`, start index `k`, length `n`: loop `i = 0 … n-1`, copy `sub[i] = s[k+i]`, then `sub[n] = \'\\0\'`. Validate `k >= 0 && k + n <= strlen(s)`. Equivalent to `strncpy`/`memcpy` usage.'] },
        { q: 'Evaluate the output: `int arr[]={1,2,5,7,9}; printf("%d", sizeof(arr)/sizeof(arr[0]));` and comment.', marks: 3, type: 'revision',
          a: ['`sizeof(arr)` = total bytes (5 × 4 = 20), `sizeof(arr[0])` = 4 → result **5**, the number of elements. This is the standard idiom to get array length in C.'] },
        { q: 'Differentiate between 1-D and 2-D arrays.', marks: 4, type: 'revision',
          a: ['1-D array: single row of same-type elements, one subscript `a[i]`, represents lists/vectors. 2-D array: grid of rows × columns with two subscripts `a[i][j]`, represents matrices/tables, stored in row-major order. Memory: 1-D = n×size bytes; 2-D = r×c×size contiguous bytes.'] }
      ]
    },
    /* ============ UNIT 4 ============ */
    {
      id: 'u4', no: 4, title: 'User Defined Functions', hours: 7, module: 'C',
      topics: [
        {
          id: 'c1u4t1', title: 'Functions: definition, advantages, prototype, signature, calling',
          video: 'C user defined functions prototype call by value call by reference tutorial',
          body: [
            ['p', 'A **function** is a named, reusable block of statements that performs a specific task. It supports the **modular approach**: break a big program into small independent modules.'],
            ['h', 'Parts of a function'],
            ['ol', [
              '**Prototype (declaration):** `int add(int, int);` — tells the compiler name, return type, parameter types.',
              '**Definition:** `int add(int a, int b) { return a + b; }` — the actual body.',
              '**Call:** `sum = add(x, y);` — transfers control to the function.'
            ]],
            ['p', '**Function signature** = function name + parameter list (types & order) — return type is *not* part of overloading signature (C has no overloading, but this definition matters in C++/headers).'],
            ['h', 'Advantages of functions'],
            ['ul', [
              'Modularity & reusability — write once, use many times.',
              'Top-down design, easier debugging and testing of small pieces.',
              'Reduces code size and avoids repetition.',
              'Improves readability and maintainability; information hiding.'
            ]],
            ['h', 'Types of functions'],
            ['ul', [
              'Library/standard functions (`printf`, `sqrt`) vs user-defined functions.',
              'Based on return: with return value / without return (`void`) / no-argument.',
              'Based on parameters: no-param, one-param, multi-param.'
            ]],
            ['exam', 'Jun 2022: “types of user-defined functions” (2 marks); “function prototype” asked repeatedly.']
          ]
        },
        {
          id: 'c1u4t2', title: 'Parameter passing: call by value vs call by reference; scope, lifetime & storage classes',
          video: 'C call by value call by reference scope lifetime storage classes auto static extern register',
          body: [
            ['h', 'Call by value vs Call by reference'],
            ['ul', [
              '**Call by value:** a *copy* of the actual argument is passed to the formal parameter — changes inside the function **do not affect** the original. Default in C.',
              '**Call by reference:** the *address* of the argument is passed (pointer parameter) so the function can modify the caller\'s variable — `swap(&a, &b)` with `void swap(int *x, int *y)`.'
            ]],
            ['code', 'void byValue(int n)  { n = 99; }            // caller\'s n unchanged\nvoid byRef(int *n)   { *n = 99; }           // caller\'s n becomes 99\n\nint a = 1; byValue(a);   // a == 1\nbyRef(&a);               // a == 99'],
            ['h', 'Scope, lifetime & storage classes (revision summary)'],
            ['table', {
              head: ['Storage class', 'Scope', 'Lifetime', 'Initial value', 'Memory'],
              rows: [
                ['`auto` (local default)', 'inside block', 'block execution', 'garbage', 'stack'],
                ['`static` (local)', 'inside block', '**whole program**', '0', 'data segment'],
                ['`extern` (global default)', 'whole program / other files', 'program run', '0', 'data segment'],
                ['`register`', 'inside block', 'block execution', 'garbage', 'CPU register']
              ]
            }],
            ['kp', '`static` local keeps its **value between function calls** — a favourite PYQ (“which variable retains value between function calls → static”). Global default storage class = `extern`; local default = `auto`.'],
            ['exam', 'Dec 2019 MCQ: default storage class of global variable = extern; of local = auto. Asked to explain all four with examples (6 marks, Jan 2024).']
          ]
        },
        {
          id: 'c1u4t3', title: 'Recursion: memory stack, types of recursion, recursion vs iteration',
          video: 'recursion in C memory stack types of recursion vs iteration factorial fibonacci',
          body: [
            ['p', '**Recursion** is the technique where a function **calls itself** directly or indirectly to solve a smaller instance of the same problem. Every recursive call must move toward a **base condition** that stops the recursion.'],
            ['code', 'int fact(int n) {\n    if (n <= 1) return 1;        // base condition\n    return n * fact(n - 1);      // recursive call\n}'],
            ['h', 'How memory stack handles recursion'],
            ['ul', [
              'Each call pushes a new **stack frame** (local variables, parameters, return address) onto the system stack.',
              'The topmost frame executes first; when it returns, its frame is popped and the previous frame resumes.',
              'When the base case returns, frames unwind one by one — hence recursion uses **O(n) extra stack space**.',
              'Stack **overflow** occurs if recursion goes too deep (no base case).'
            ]],
            ['h', 'Types of recursion'],
            ['ul', [
              '**Direct:** function calls itself (`fact`). **Indirect:** A calls B which calls A.',
              '**Tail recursion:** recursive call is the last statement — optimisable to iteration.',
              '**Head (non-tail) recursion:** work happens after the recursive call (e.g. factorial, Tower of Hanoi).',
              '**Linear:** one recursive call (fibonacci); **tree recursion:** multiple calls (fibonacci naive, Tower of Hanoi).'
            ]],
            ['h', 'Recursion vs Iteration'],
            ['ul', [
              'Recursion: concise, natural for divide-and-conquer (trees, Hanoi, GCD); overhead of function calls & stack memory.',
              'Iteration: faster, constant memory, no stack overflow risk; but harder for problems naturally defined recursively.',
              'Every recursive program can be rewritten iteratively using an explicit stack.'
            ]],
            ['exam', 'Dec 2017: “recursive function to get GCD” (5); Dec 2019: “types of recursion with example”; Jan 2024: “recursion vs iteration”.']
          ]
        },
        {
          id: 'c1u4t4', title: 'Applications: nCr, series summation, matrix ops & recursion using functions',
          video: 'C program nCr using recursion series sum function call by reference examples',
          body: [
            ['ul', [
              '**nCr with recursion:** `nCr(n,r) = nCr(n-1,r-1) + nCr(n-1,r)` with base `nCr(n,0)=nCr(n,n)=1`.',
              '**Series `1 + x/1! + x²/2! + … + xⁿ/n!`:** loop maintaining `term *= x/i` then `sum += term`.',
              '**Matrix add/sub/mul via functions:** pass 2-D arrays as parameter `void mul(int a[][N], int b[][N], int c[][N], int n)` — first dimension may be omitted, second must be specified.',
              '**Interchange max & min in an array using function:** find indices of max/min in one pass, then swap via pointer parameters (call by reference).'
            ]],
            ['code', 'double series(double x, int n) {\n    double term = 1, sum = 1;\n    for (int i = 1; i <= n; i++) { term *= x / i; sum += term; }\n    return sum;\n}'],
            ['exam', 'Lab syllabus repeatedly lists: nCr using function, factorial & GCD by recursion, call by value/reference demonstration — favourite 6-mark program choices.']
          ]
        }
      ],
      pyq: [
        { q: 'Differentiate between call by value and call by reference.', marks: 5, year: 'Dec 2018', type: 'subjective',
          a: [
            '1. **Call by value:** a *copy* of the actual argument is sent; **call by reference:** the *address* of the actual argument is sent (via `&` and pointer).',
            '2. In call by value, modifications inside the function do **not** affect the original; in call by reference the original variable **is modified**.',
            '3. Formal parameters in call by value are ordinary variables; in call by reference they are **pointers** (`*p`).',
            '4. Call by value is the default in C; call by reference must be explicitly implemented with pointers.',
            '5. Call by value is safer (no side effects); call by reference is needed when a function must return multiple values or update the caller\'s data (e.g. `swap(&a,&b)`).'
          ] },
        { q: 'Explain the concept of recursive function with an example. How is memory managed using stack?', marks: 5, year: 'Dec 2018', type: 'subjective',
          a: [
            'A **recursive function** calls itself with a smaller input until a **base case** is reached. Example: `fact(n) = n * fact(n-1)`, `fact(1) = 1`.',
            'Memory: each call is pushed as a **stack frame** holding parameters, locals and the return address. Calls stack up (fact(5) → fact(4) → … → fact(1)); the base case returns first, and each frame pops off, multiplying results on the way back.',
            'Trace: fact(4) frames: 4×fact(3) → 3×fact(2) → 2×fact(1)=2 → returns 6 → 24. Stack overflow occurs if the base case is missing.'
          ] },
        { q: 'Explain the difference between a null pointer and a void pointer.', marks: 5, year: 'Dec 2018', type: 'subjective',
          a: [
            '**Null pointer:** a pointer that points to **no valid location** — `int *p = NULL;` (address 0). Dereferencing it causes a segmentation fault. Used to indicate "not allocated / not assigned".',
            '**Void pointer (`void *`):** a pointer of **unknown/generic type** that can hold the address of *any* data type; it cannot be dereferenced directly without first casting to a specific type. Used by `malloc()` which returns `void *`.',
            'Key difference: null = *no address*; void = *typed address hidden* (generic pointer).'
          ] },
        { q: 'Differentiate between malloc() and calloc().', marks: 5, year: 'Dec 2018', type: 'subjective',
          a: [
            '1. `malloc(size)` allocates a **single contiguous block** of `size` bytes; `calloc(n, size)` allocates memory for **n blocks each of `size` bytes** (total n×size).',
            '2. `malloc` memory is **uninitialized (garbage)**; `calloc` memory is **zero-initialized**.',
            '3. Signature: `void *malloc(size_t)` vs `void *calloc(size_t n, size_t size)`.',
            '4. Both declared in `<stdlib.h>`, return `NULL` on failure, and are freed with `free()`.'
          ] },
        { q: 'What is prototype declaration of a function? What are its advantages?', marks: 3, year: 'Dec 2017', type: 'subjective',
          a: ['A prototype declares the function\'s return type, name and parameter types before its first use, e.g. `float area(float, float);`.', 'Advantages: (i) compiler checks argument types/count — catches bugs early; (ii) function may be defined later or in another file; (iii) enables default argument promotions; (iv) avoids implicit declaration warnings (which default to `int`).'] },
        { q: 'Write a function isPrime() that returns 1 if the argument is prime, else 0.', marks: 5, year: 'Dec 2019', type: 'program',
          a: ['```c\nint isPrime(int n) {\n    if (n <= 1) return 0;\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) return 0;\n    return 1;\n}\n/* usage: if (isPrime(m)) printf("prime"); */\n```', 'Loop only up to √n → O(√n). Returning 0/1 makes it a *predicate function* usable inside `if` directly.'] },
        { q: 'Write a recursive function to return the sum of first 25 natural numbers. Also write Fibonacci using recursion.', marks: 6, year: 'Jan 2024 / Jun 2022', type: 'program',
          a: ['```c\nint sumN(int n) { return n == 0 ? 0 : n + sumN(n - 1); }   /* sumN(25) = 325 */\nint fib(int n)  { return n <= 1 ? n : fib(n-1) + fib(n-2); }\n```', '`sumN` is linear recursion O(n); naive `fib` is tree recursion O(2ⁿ) — can be improved with memoization.'] },
        { q: 'Differentiate between an iterative function and a recursive function. Which will be preferred in which circumstances?', marks: 4, year: 'Dec 2019 / Jan 2024', type: 'subjective',
          a: [
            '**Iteration** uses loops; **recursion** uses function calls to repeat.',
            'Iteration: constant memory, faster (no call overhead), no stack overflow; preferred for simple repetitive tasks (sum, search, simple loops).',
            'Recursion: elegant for problems defined recursively (tree traversals, Tower of Hanoi, divide & conquer, GCD); preferred when the logic is naturally self-similar and code clarity matters more than raw speed.',
            'All recursion can be converted to iteration using an explicit stack; mutual recursion/tail recursion favour iterative optimisation.'
          ] }
      ],
      extra: [
        { q: 'What are the different parameter passing techniques in C? Show with a swap example.', marks: 6, type: 'revision',
          a: ['C supports: (i) **pass by value** (default, copy), (ii) **pass by address/reference** (pointer — `swap(&a,&b)`), (iii) **pass by value-result** (not native in C). Only (i) and (ii) exist in C. Example of (ii): `void swap(int *x,int *y){int t=*x;*x=*y;*y=t;}`.'] },
        { q: 'Explain function overloading situation in C via different names (and why C lacks true overloading).', marks: 3, type: 'revision',
          a: ['C does **not** support overloading (same name, different parameters) because it doesn\'t use name mangling. Workarounds: different function names (`addInt`, `addFloat`) or macros. This is a C++/Java feature.'] },
        { q: 'What happens if a recursive function has no base condition?', marks: 2, type: 'revision',
          a: ['The function keeps calling itself indefinitely until the **stack overflow** runtime error occurs (system stack exhausted) — the program crashes.'] },
        { q: 'Write a program to calculate nCr using a function (both iterative and recursive).', marks: 6, type: 'revision',
          a: ['Iterative: compute nCr = n!/(r!(n-r)!) with factorial function. Recursive: `nCr(n,r) = nCr(n-1,r-1) + nCr(n-1,r)`, base `r==0 || r==n → 1`. Pascal-triangle property makes it elegant.'] },
        { q: 'How do you pass an array to a function? Explain with example.', marks: 6, year: 'Dec 2019', type: 'revision',
          a: ['Array name decays to a pointer to its first element, so passing `arr` passes an **address** — the function receives a pointer, not a copy (changes affect the original). Example: `void show(int a[], int n)` or `void show(int *a, int n)`; call `show(arr, 10)`. The size must be passed separately since the pointer carries no length.'] },
        { q: 'Differentiate between function declaration and function definition.', marks: 3, year: 'Dec 2019', type: 'revision',
          a: ['**Declaration (prototype):** ends with `;`, has no body — only informs the compiler of the signature. **Definition:** contains the body `{ … }` where the actual code lives; there can be only one definition per function but many declarations.'] }
      ]
    },
    /* ============ UNIT 5 ============ */
    {
      id: 'u5', no: 5, title: 'Pointers in C', hours: 6, module: 'C',
      topics: [
        {
          id: 'c1u5t1', title: 'Pointer basics: declaration, dereferencing, & and * operators, pointer arithmetic',
          video: 'C pointers tutorial address of dereference operator pointer arithmetic',
          body: [
            ['p', 'A **pointer** is a variable that **stores the memory address** of another variable. Declared as `type *name;` e.g. `int *p;`. It gives direct memory access — the reason C is called a middle-level language.'],
            ['ul', [
              '`&x` → **address-of** operator: gives the location of `x`.',
              '`*p` → **dereference** operator: gives the *value stored at* the address in `p` (or declares a pointer in a declaration).',
              '`*(&num)` ≡ `num` — dereferencing an address gives back the value (asked in PYQ).',
              'Uninitialized pointer = **garbage pointer** — dereferencing it is undefined (crash). Always initialise: `int *p = &x;` or `p = NULL;`.'
            ]],
            ['code', '#include <stdio.h>\nint main() {\n    int x = 40, *p = &x;\n    printf("address = %p\\nvalue = %d\\n", (void*)p, *p);  // &x , 40\n    *p = 99;            // modifies x through pointer\n    printf("%d", x);    // 99\n    printf("%d", *(&x)); // 40->99, shows *(&num) == num\n    return 0;\n}'],
            ['h', 'Pointer arithmetic'],
            ['ul', [
              '`p++`, `p + 1` move to the **next element** of its type — for `int*`, address changes by `sizeof(int)` bytes (not 1).',
              '`p - q` between pointers of same type gives the **number of elements** between them.',
              '`*p + 1` adds 1 to the *value*; `*(p + 1)` accesses the *next location* — a classic distinction.'
            ]],
            ['kp', 'Pointer size = 2 bytes (16-bit) / 4 bytes (32-bit) / 8 bytes (64-bit) regardless of type. `&num` = address, `*p` = value at address, `*(&num)` = `num`.'],
            ['exam', 'Dec 2017 MCQ: “*(&num) is equivalent to (c) num”. Mar 2024 MCQ: “if p=1000 (int*), p+5 = 1020”.']
          ]
        },
        {
          id: 'c1u5t2', title: 'Constant pointers, null & generic pointers, pointers with functions and arrays',
          video: 'C constant pointer null pointer void pointer array of pointers function pointers',
          body: [
            ['ul', [
              '**Constant pointer:** `int *const p = &x;` — address cannot change (pointee can).',
              '**Pointer to constant:** `const int *p;` — value cannot change through p (address can).',
              '**Both constant:** `const int *const p;`.',
              '**Null pointer:** `int *p = NULL;` points to nothing — checked before dereference.',
              '**Generic (`void *`) pointer:** holds any type address; must be cast before dereferencing; returned by `malloc`.'
            ]],
            ['h', 'Pointers and arrays'],
            ['ul', [
              'Array name = constant pointer to element 0. `a[i] ≡ *(a+i) ≡ *(i+a) ≡ i[a]`.',
              'Passing an array to a function actually passes its **base address** — the function can modify the original array.',
              '`p = arr; p++;` moves to `arr[1]`.'
            ]],
            ['h', 'Pointer to pointer, array of pointers, function pointers'],
            ['ul', [
              '**Pointer to pointer:** `int **pp = &p;` — used in dynamic 2-D arrays and to modify a pointer inside a function.',
              '**Array of pointers:** `char *names[] = {"C","Python","DS"};` — array of string addresses (memory-efficient list of strings).',
              '**Function pointer:** `int (*fp)(int, int) = add;` then `fp(2,3)` — basis of callbacks, qsort, jump tables.'
            ]],
            ['code', 'int add(int a, int b) { return a + b; }\nint (*f)(int, int) = add;\nprintf("%d", f(2, 3));   // 5'],
            ['exam', 'Jan 2024 / Mar 2021: “pointer to a function with example” (6 marks) and “access 1-D array using pointer” (program).']
          ]
        },
        {
          id: 'c1u5t3', title: 'Dynamic memory allocation: malloc, calloc, realloc, free; pointer to structure',
          video: 'C dynamic memory allocation malloc calloc realloc free pointer to structure',
          body: [
            ['p', 'Dynamic allocation creates memory **at run time** from the heap — size can be decided while the program runs (unlike static arrays).'],
            ['table', {
              head: ['Function', 'Header', 'Initialisation', 'Use'],
              rows: [
                ['`malloc(size)`', 'stdlib.h', 'garbage', 'single block of `size` bytes'],
                ['`calloc(n, size)`', 'stdlib.h', '**zero**', 'array of n elements of `size`'],
                ['`realloc(p, size)`', 'stdlib.h', 'keeps old data', 'grow/shrink an existing block'],
                ['`free(p)`', 'stdlib.h', '—', 'releases allocated memory']
              ]
            }],
            ['code', 'int *a = (int*)malloc(n * sizeof(int));   // or calloc(n, sizeof(int))\nif (a == NULL) { printf("allocation failed"); exit(1); }\nfor (i = 0; i < n; i++) scanf("%d", &a[i]);\na = (int*)realloc(a, 2 * n * sizeof(int));  // grow\nfree(a); a = NULL;   // avoid dangling pointer'],
            ['ul', [
              'Always check for `NULL` return — allocation can fail.',
              'Forgetting `free()` causes **memory leak**; freeing twice is undefined.',
              'Dangling pointer: pointer still holding a freed address — set to `NULL` after free.'
            ]],
            ['h', 'Pointer to structure'],
            ['p', '`struct student *ptr = &s;` Access members with **arrow operator**: `ptr->roll` ≡ `(*ptr).roll`. Used heavily for linked lists and dynamic structures.'],
            ['kp', '`malloc` = garbage + single size; `calloc` = zero + count×size; both in **stdlib.h**; always `free()`. Structure pointer uses **`->`**.'],
            ['exam', 'Jan 2024 (6 marks): explain malloc/calloc/realloc/free each with example. Dec 2017: “explain dynamic memory allocation”.']
          ]
        },
        {
          id: 'c1u5t4', title: 'Programs: arrays & strings via pointers, structure with pointer, linked list basics',
          video: 'C program array using pointer string character pointer structure pointer linked list',
          body: [
            ['code', '/* read & display integer array using pointer */\nint a[5], *p = a;\nfor (i = 0; i < 5; i++) scanf("%d", p + i);\nfor (i = 0; i < 5; i++) printf("%d ", *(p + i));'],
            ['code', '/* count characters, words, lines using char pointer */\nchar s[200]; int words = 0, inWord = 0;\nchar *q = s;\n// after gets(s): loop until *q\n// if *q == \'\\n\' lines++ ; if isspace(*q) inWord=0 else if(!inWord){words++;inWord=1;}'],
            ['ul', [
              '**Structure with pointer:** declare `struct time { int h, m, s; }; struct time t, *p = &t;` and read/display using `p->h`.',
              '**Linked list preview (lab):** each node = `struct node { int data; struct node *next; };` — nodes linked via pointers; insert/delete by adjusting `next` links; display in reverse using recursion or an auxiliary stack (asked in lab list).',
              '**Stack/Queue via dynamic memory (lab):** implement PUSH/POP using `malloc` nodes or a dynamically allocated array.'
            ]],
            ['exam', 'Lab 07 programs (pointer section) directly appear as 6–7 mark theory questions: “program to read/display array using pointer”, “pointer to structure”, “singly linked list reverse display”.']
          ]
        }
      ],
      pyq: [
        { q: 'Write the advantages of using pointers.', marks: 4, year: 'Dec 2017', type: 'subjective',
          a: [
            '1. **Dynamic memory allocation** — memory can be allocated/freed at run time (`malloc`/`free`).',
            '2. **Efficient handling of arrays, strings and data structures** like linked lists, trees, graphs — no need to shift elements.',
            '3. **Call by reference** — a function can modify multiple caller variables (return >1 value).',
            '4. **Reduced memory usage & faster access** — passing an address instead of copying large structures/arrays.',
            '5. Enables **pointer arithmetic**, function pointers/callbacks and building complex structures (self-referential structures).'
          ] },
        { q: 'Explain the term dynamic memory allocation. How is it different from static allocation?', marks: 4, year: 'Dec 2017', type: 'subjective',
          a: [
            '**Dynamic memory allocation** = obtaining memory from the heap **at run time** using `malloc`, `calloc`, `realloc`, released by `free()` — the size is decided while the program executes.',
            'Static allocation: size fixed at compile time (`int a[100];`), memory from stack/data segment, lifetime tied to block/program, cannot be resized.',
            'Dynamic: variable size, explicit control, survives across functions if stored in a global/return pointer; must be freed manually to avoid leaks.'
          ] },
        { q: 'How are arrays related to pointers?', marks: 4, year: 'Dec 2017', type: 'subjective',
          a: [
            'An array name is a **constant pointer to its first element**. `a` and `&a[0]` hold the same address.',
            'Element access `a[i]` is internally `*(a + i)` — pointer arithmetic gives random access.',
            'Passing an array to a function passes the base address (pointer), not a copy — so the function can modify the original.',
            'Array size is not carried by the pointer — the length must be passed separately. `sizeof(a)` works only where the array is visible (compile-time known).'
          ] },
        { q: 'Write a program in C to input and print array elements using pointer.', marks: 5, year: 'Dec 2019', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    int n, a[50], *p;\n    scanf("%d", &n);\n    p = a;\n    for (int i = 0; i < n; i++) scanf("%d", p + i);\n    for (int i = 0; i < n; i++) printf("%d ", *(p + i));\n    return 0;\n}\n```', '`p + i` gives the address of i-th element; `*(p + i)` gives its value — exactly equivalent to `a[i]`.' ] },
        { q: 'Can we assign a pointer variable to another pointer variable? Justify with example.', marks: 5, year: 'Dec 2019', type: 'subjective',
          a: ['**Yes** — both must be of the *same compatible type* (or one is `void*`/NULL). Example: `int x = 10, *p = &x, *q; q = p; *q = 20;` now `x == 20` — both `p` and `q` point to `x`.', 'Type mismatch (`int* = float*`) requires an explicit cast; assigning `NULL` is always allowed. Pointers can also be compared, subtracted (same array) and copied.'] },
        { q: 'What do you mean by pointer in C? State advantages of pointer over memory variable.', marks: 6, year: 'Mar 2024', type: 'subjective',
          a: [
            'A **pointer** is a variable that stores the address of another memory variable, enabling indirect access (`int *p = &x;` → `*p` gives x\'s value).',
            'Advantages over ordinary (memory) variables: (i) access/modify data indirectly — useful when the value is not known at compile time; (ii) enable **dynamic memory allocation**; (iii) save memory by passing addresses instead of large data; (iv) allow a function to return/modify multiple values; (v) build dynamic data structures (linked list, tree) where ordinary variables would need fixed contiguous memory.'
          ] },
        { q: 'Write a program using structure to read and display roll, name and marks of 3 subjects of a student (with pointer to structure).', marks: 6, year: 'Dec 2017', type: 'program',
          a: ['```c\n#include <stdio.h>\nstruct student { int roll; char name[30]; int m[3]; };\nint main() {\n    struct student s, *p = &s;\n    printf("roll name m1 m2 m3: ");\n    scanf("%d %s %d %d %d", &p->roll, p->name, &p->m[0], &p->m[1], &p->m[2]);\n    printf("Roll=%d Name=%s Marks=%d %d %d Avg=%.2f",\n        p->roll, p->name, p->m[0], p->m[1], p->m[2],\n        (p->m[0]+p->m[1]+p->m[2])/3.0);\n    return 0;\n}\n```', 'Members accessed via **arrow operator** `->` when using a structure pointer.'] },
        { q: 'Write a program to add two numbers using pointers and function.', marks: 6, year: 'Mar 2024', type: 'program',
          a: ['```c\n#include <stdio.h>\nint add(int *a, int *b) { return *a + *b; }\nint main() {\n    int x = 12, y = 30;\n    printf("sum = %d", add(&x, &y));\n    return 0;\n}\n```', 'Demonstrates call by reference: addresses passed, values dereferenced inside the function.'] },
        { q: 'Differentiate between structure and union.', marks: 4, year: 'Dec 2017 / Dec 2019', type: 'subjective',
          a: [
            '1. In a **structure**, each member gets its **own memory** (memory = sum of members); in a **union**, all members **share the same memory** (memory = size of the largest member).',
            '2. Structure: all members **accessible simultaneously**; union: **only one member valid** at a time (writing one overwrites another).',
            '3. Structure uses `.` / `->` for each member independently; union same syntax but reading a member other than the last written gives garbage/platform-dependent value.',
            '4. Structures are used for grouping related data (student record); unions save memory and are used for type-punning / overlaying bytes.'
          ] },
        { q: 'What is the significance of EOF? What are the common uses of rewind() and ftell()?', marks: 5, year: 'Dec 2018 / Dec 2017', type: 'subjective',
          a: [
            '**EOF (End Of File)** — a macro (`EOF`, usually −1) returned by file functions (`fgetc`, `fgets`, `scanf`) when the end of file is reached; used as loop sentinel for reading files.',
            '**`ftell(fp)`** — returns the **current file position** (offset from beginning) in bytes; useful to know file size or track position.',
            '**`rewind(fp)`** — resets the file position pointer to the **beginning** of the file (equivalent to `fseek(fp, 0, SEEK_SET)`), so the file can be read again from the start.'
          ] },
        { q: 'What are the different modes by which a file can be opened? Describe each.', marks: 6, year: 'Dec 2018', type: 'subjective',
          a: [
            'Modes passed as second argument to `fopen("f.txt", "mode")`: (i) **`r`** — read only; file must exist; pointer at start.',
            '(ii) **`w`** — write only; **creates/truncates** the file (old content lost).',
            '(iii) **`a`** — append; creates if not exists; pointer at end so new data goes after existing content.',
            '(iv) **`r+`** — read+write; file must exist; pointer at start.',
            '(v) **`w+`** — read+write; creates/truncates.',
            '(vi) **`a+`** — read+append; data written only at end but reading possible anywhere.',
            'Binary variants add `b`: `rb`, `wb`, `ab` etc. for non-text files.'
          ] },
        { q: 'How does append mode differ from write mode in a file?', marks: 3, year: 'Dec 2017', type: 'subjective',
          a: ['**Write mode (`w`)**: creates the file if absent and **erases all existing content** (truncate); writing starts at the beginning.', '**Append mode (`a`)**: creates the file if absent but **preserves existing content**; new data is always added at the **end** of the file.'] },
        { q: 'Write a program to copy the content of one file to another.', marks: 5, year: 'Dec 2017', type: 'program',
          a: ['```c\n#include <stdio.h>\nint main() {\n    FILE *f1 = fopen("src.txt", "r"), *f2 = fopen("dst.txt", "w");\n    if (!f1 || !f2) { printf("error"); return 1; }\n    char ch;\n    while ((ch = fgetc(f1)) != EOF) fputc(ch, f2);\n    fclose(f1); fclose(f2);\n    return 0;\n}\n```', 'Character-by-character copy; alternatively use a buffer with `fread`/`fwrite` for efficiency.'] }
      ],
      extra: [
        { q: 'Distinguish between printf() and fprintf().', marks: 3, year: 'Dec 2017 / Dec 2019', type: 'revision',
          a: ['`printf(format, …)` writes to **stdout** (screen). `fprintf(fp, format, …)` writes to the **file** associated with the file pointer `fp` (or to `stderr` if `fp = stderr`). Otherwise identical format specifiers.'] },
        { q: 'Explain sequential access and random access to a file.', marks: 4, year: 'Dec 2019', type: 'revision',
          a: ['**Sequential:** data read/written from beginning to end, one record after another (`fgets`, `fgetc`) — simple but slow for targeted lookups. **Random:** using `fseek(fp, offset, origin)` the position jumps directly to any byte — allows reading/updating any record by position (`ftell` + `fseek`).'] },
        { q: 'What is dangling pointer? How do you avoid it?', marks: 3, type: 'revision',
          a: ['A pointer that still points to memory which has been **freed** is a dangling pointer; dereferencing gives garbage/crash. Avoid by setting `p = NULL;` immediately after `free(p)` and not using the pointer after free.'] },
        { q: 'Write a program to create a singly linked list of n nodes and display it in reverse order (using pointer concept).', marks: 7, type: 'revision',
          a: ['Build nodes with `next` pointers; for reverse display either (i) **recursion** (`displayRev(head->next)` then print `head->data`) or (ii) iterative method using an auxiliary array/stack of addresses. This is a lab program from COPC211 and appears as a 6–7 mark theory question.'] },
        { q: 'What will be the output? `int x=3; int *p=&x; printf("%d %d", x, ++*p);`', marks: 2, type: 'revision',
          a: ['`++*p` increments the *value pointed to* (precedence: `*` binds tighter than `++` as prefix on the dereferenced value) → x becomes 4. Output: **`3 4`**. Note if it were `(*p)++` the printed second value would still be 3 (postfix within same printf evaluation order is undefined — avoid mixing).'] },
        { q: 'Differentiate between pointer to a structure and array of structures.', marks: 4, type: 'revision',
          a: ['**Pointer to structure** stores the address of one structure variable; members accessed with `->` — used for dynamic/linked structures. **Array of structures** stores many structure values contiguously; accessed with `s[i].member` — used for fixed record tables. They can combine: `struct s *p = arr;` then `p[i].m`.'] }
      ]
    }
  ]
};
