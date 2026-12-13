/* CST205 — Data Structures, Revised 2022 syllabus */
window.CST205 = {
  code: 'CST205',
  title: 'Data Structures',
  fullTitle: 'Data Structures',
  credits: 3, hours: 45, category: 'Program Core',
  aim: [
    'To study the structured programming concept.',
    'To study Linear Data Structure.',
    'To study Dynamic Memory Allocation.',
    'To study Non-Linear Data Structure.',
    'To study user defined Graph theory.',
    'To study Recursion in depth.'
  ],
  outcomes: [
    'Computationally formulate basic problems and write code to execute them.',
    'Good understanding of Data Structures and their applications in algorithms.',
    'Example-based learning: formulate, analyse and develop solutions for DS problems.'
  ],
  refs: [
    'Introduction to Data Structures in C — Kamthane, Pearson',
    'Data Structures Using C — Reema Thareja, Oxford University Press India',
    'Data Structures — Seymour Lipschutz, McGraw-Hill Education',
    'A Simplified Approach to Data Structures — Pawan Goyal, SPD',
    'Data Structures Using C — Tenenbaum, Pearson',
    'Data Structures and Algorithms — Aho, Pearson'
  ],
  units: [
    /* ===== UNIT 1 ===== */
    {
      id: 'u1', no: 1, title: 'Introduction to Data Structures', hours: 3, module: 'A',
      topics: [
        {
          id: 'c5u1t1', title: 'Basic terminology & classification of data structures',
          video: 'data structures classification linear non-linear primitive abstract tutorial',
          body: [
            ['p', 'A **data structure** is a *collection of data elements together with the relationships (structure) among them* and the operations that can be performed on them. Choosing the right DS makes algorithms efficient.'],
            ['h', 'Basic terminology'],
            ['ul', [
              '**Data item / element:** a single unit of data (e.g. one record).',
              '**Field:** a sub-unit of a data item (name, roll).',
              '**Record:** a collection of fields about one entity.',
              '**File:** a collection of records of the same type.',
              '**Key:** the field used to uniquely identify a record (primary key).',
              '**Node:** a structure containing data + links (in linked structures).'
            ]],
            ['h', 'Classification'],
            ['table', {
              head: ['Category', 'Types', 'Examples'],
              rows: [
                ['**Primitive**', 'built-in', 'int, float, char, bool'],
                ['**Non-primitive**', '**Linear**', 'Array, Stack, Queue, Linked List'],
                ['**Non-primitive**', '**Non-linear**', 'Tree, Graph, Heap'],
                ['**Abstract (ADT)**', 'behaviour only', 'Stack ADT, Queue ADT, List ADT']
              ]
            }],
            ['p', 'A **linear DS** stores elements in a sequence (each element has a unique successor except the last). A **non-linear DS** stores hierarchically or with many-to-many links (a node may have multiple successors).'],
            ['kp', '**Data structure = data + structure + operations.** Linear → array, stack, queue, linked list; Non-linear → tree, graph.'],
            ['exam', 'Mar 2023 / Jun 2022: define data structure; primitive vs non-primitive, linear vs non-linear with examples (4 marks).']
          ]
        },
        {
          id: 'c5u1t2', title: 'Operations on data structures',
          video: 'operations on data structures traversal searching insertion deletion sorting merging',
          body: [
            ['ul', [
              '**Traversal** — visit every element once (e.g. print all nodes).',
              '**Searching** — find location of a given element (linear/binary search).',
              '**Insertion** — add a new element at a valid position.',
              '**Deletion** — remove an existing element.',
              '**Sorting** — arrange elements in some order (ascending/descending).',
              '**Merging** — combine two sorted collections into one sorted.',
              '**Updating** — modify the value of an existing element.',
              '**Deletion/Insertion cost** depends on the structure: O(1) at known link, O(n) mid-array.'
            ]],
            ['kp', 'The six classic operations: **traverse, search, insert, delete, sort, merge**.'],
            ['exam', 'Asked as short questions repeatedly (Jun 2022 group B: “operations that can be performed on a stack”).']
          ]
        }
      ],
      pyq: [
        { q: 'What is a data structure? List the areas in which data structures are applied extensively.', marks: 4, year: 'Dec 2019 / Jun 2022', type: 'subjective',
          a: [
            'A **data structure** is a way of organising and storing data so that it can be accessed and modified efficiently — it defines both the *layout of data* and the *operations* allowed on it (e.g. array, stack, tree).',
            'Applications: **compilers** (symbol tables, syntax trees), **operating systems** (process queues, memory management), **databases** (B-trees, indexing), **networking** (routing tables, queues), **graphics** (graphs, heaps), **AI** (game trees, search spaces), **numerical computation**, **string processing** (tries).'
          ] },
        { q: 'Differentiate between primitive and non-primitive, linear and non-linear data structures with examples.', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Primitive:** basic types built into the language (int, float, char) — store single values, no internal structure.',
            '**Non-primitive:** user-defined collections of primitives with relationships — arrays, lists, trees, graphs.',
            '**Linear:** elements form a *sequence*; each element has at most one next element — array, stack, queue, linked list. Access is sequential.',
            '**Non-linear:** elements have *hierarchical or many-to-many* relationships — a node may have multiple children/peers — tree, graph, heap.',
            'Example: student marks list = linear; org-chart / family tree = non-linear.'
          ] },
        { q: 'Differentiate between data type and data structure.', marks: 4, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Data type:** defines the *kind of value* a variable can hold plus the range of values and legal operations (int, char, float) — a single value concept, supported by the language.',
            '**Data structure:** defines *how a collection of data elements is organised and related* plus operations on them (array, tree) — a composite concept, usually user-defined.',
            'Data type is about *what*; data structure is about *how data is stored together*. A data structure is implemented using one or more data types.'
          ] },
        { q: 'What is overflow and underflow? Give an example of each.', marks: 4, year: 'Dec 2019', type: 'short',
          a: ['**Overflow:** trying to *insert* when there is **no space** (e.g. push into a full stack / full array). **Underflow:** trying to *delete/access* when there is **nothing to remove** (e.g. pop from an empty stack). Both must be checked by algorithms to avoid errors.'] },
        { q: 'What is an ADT? Give examples.', marks: 3, year: 'Mar 2023 / Jan 2024', type: 'short',
          an: '',
          a: ['An **Abstract Data Type** specifies *what* operations exist and their behaviour, **hiding how** they are implemented (abstraction). Example: Stack ADT — `push`, `pop`, `top`, `isEmpty` — implemented using array or linked list. Other examples: Queue ADT, List ADT, Map ADT.'] },
        { q: 'What is backtracking? Mention one application.', marks: 2, year: 'Jun 2022', type: 'short',
          a: ['**Backtracking** is an algorithmic paradigm that builds a solution step by step and **reverts (backtracks) when a step leads to a dead end**, trying alternative choices. Applications: N-Queens, Sudoku solving, maze solving, subset-sum.'] },
        { q: 'What do you mean by sparse matrix? How is it represented?', marks: 4, year: 'Dec 2019', type: 'short',
          a: ['A matrix in which **most elements are zero** is *sparse* (e.g. 1000×1000 with 20 non-zeros). Storing all zeros wastes memory, so it is represented compactly as a **triplet list** `(row, col, value)` of non-zero elements, or via linked list of non-zero entries — memory drops from O(n²) to O(non-zeros).'] }
      ],
      extra: [
        { q: 'Why is selecting a proper data structure important for a program?', marks: 3, type: 'revision',
          a: ['It determines **time complexity** of operations (O(1) lookup in hash vs O(n) in list), **memory usage**, and how easily operations like search/insert/delete can be implemented — the right choice can change an algorithm from hours to milliseconds.'] },
        { q: 'What is a linear list? Give two examples with their limitations.', marks: 4, type: 'revision',
          a: ['A linear list stores elements in order where each element (except ends) has a unique predecessor and successor — e.g. **array** (fixed size, costly mid-insert) and **linked list** (no random access, extra pointer memory).'] },
        { q: 'Define: node, edge, degree (as used across DS).', marks: 3, type: 'revision',
          a: ['**Node:** an entity holding data (and links) in a structure. **Edge:** a link/relationship between two nodes (in graphs/trees). **Degree:** number of edges incident to a node — in trees, number of children (leaf degree = 0).'] },
        { q: 'Difference between static and dynamic data structures.', marks: 4, type: 'revision',
          a: ['**Static:** size fixed at compile time, memory pre-allocated (array) — no size changes. **Dynamic:** size grows/shrinks at run time via pointers and allocation (linked list, tree) — flexible memory but extra overhead of pointers and slower traversal.'] }
      ]
    },
    /* ===== UNIT 2 ===== */
    {
      id: 'u2', no: 2, title: 'Linear Data Structures — Stacks, Queues & Recursion', hours: 12, module: 'A',
      topics: [
        {
          id: 'c5u2t1', title: 'Stacks: definition, array representation, push/pop/peek operations',
          video: 'stack data structure array representation push pop peek operations tutorial',
          body: [
            ['p', 'A **stack** is a linear DS in which insertion and deletion happen at **one end only (TOP)** — **LIFO** (Last In First Out). Like a pile of plates: the last plate placed is the first removed.'],
            ['ul', [
              'Operations: **PUSH** (insert at top), **POP** (remove from top), **PEEK/PEEP** (read top without removing), `isEmpty`, `isFull`.',
              '**Array representation:** `int st[MAX]; int top = -1;` (empty).',
              'PUSH: `st[++top] = x;` after checking `top == MAX-1` (overflow).',
              'POP: `return st[top--];` after checking `top == -1` (underflow).',
              'PEEK: `return st[top];` (valid only if not empty).'
            ]],
            ['code', '#define MAX 5\nint st[MAX], top = -1;\nvoid push(int x){ if(top==MAX-1){printf("OVERFLOW");return;} st[++top]=x; }\nint pop(){ if(top==-1){printf("UNDERFLOW");return -1;} return st[top--]; }\nint peek(){ return (top==-1)? -1 : st[top]; }'],
            ['kp', 'Stack = **LIFO**. If `TOP = MAX-1` → stack is **FULL**; if `TOP = -1` → empty (some books use `TOP = 0` as empty and `TOP = 1` as base — check your convention; PYQ uses TOP=MAX-1 → Full).'],
            ['exam', 'Dec 2017/2021 MCQ: “If TOP=MAX-1, then the stack is (b) Full”; “disks piled up = stack”; “function that places element = Push()”.']
          ]
        },
        {
          id: 'c5u2t2', title: 'Applications of stacks: infix→postfix, postfix evaluation, recursion',
          video: 'infix to postfix conversion postfix expression evaluation stack algorithm',
          body: [
            ['h', 'Infix → Postfix (Reverse Polish Notation)'],
            ['ol', [
              'Scan infix left to right.',
              'Operand → output.',
              '`(` → push. `)` → pop & output until `(` (discard `(`).',
              'Operator → pop & output while top has **greater-or-equal precedence** (left-assoc) — note: for right-assoc `^` use strictly greater, then push current.',
              'End: pop all remaining operators.'
            ]],
            ['p', '**Precedence:** `^` (3, right-assoc) > `* / %` (2) > `+ -` (1). Parentheses highest for grouping.'],
            ['h', 'Postfix evaluation'],
            ['ol', [
              'Scan left to right. Operand → push.',
              'Operator → pop **two** operands (b then a), apply `a op b`, push result.',
              'End → top of stack is the answer.'
            ]],
            ['code', '/* evaluate 2 3 4 + *  ( = 2*(3+4) = 14 ) */\nstack: 2, 3, 4 -> "+" pops 4,3 -> 7 -> push 7\n       -> 2, 7 -> "*" pops 7,2 -> 14'],
            ['kp', 'Postfix = operands first then operator; no parentheses needed; evaluated with a stack in one pass. Prefix form of `(A+B*C)-(D/E)` = `-*+AB*C/DE`... actually `-+A*BC/D E` → careful: prefix = `- + A * B C / D E`.'],
            ['exam', 'Dec 2017/2018/2019/2021 all ask: “write prefix/postfix form of (A+B*C)-(D/E)” and “evaluate postfix 4 2 3 * 3 - 8 4 / + +”.']
          ]
        },
        {
          id: 'c5u2t3', title: 'Queues: array representation, operations & types (circular, deque)',
          video: 'queue data structure circular queue deque input output restricted tutorial',
          body: [
            ['p', 'A **queue** is a linear DS with **two ends**: insertion at **REAR (tail)**, deletion at **FRONT (head)** — **FIFO** (First In First Out), like a queue at a counter.'],
            ['ul', [
              'Operations: **ENQUEUE** (insert at rear), **DEQUEUE** (remove from front), `front`, `rear`, `isEmpty`, `isFull`.',
              'Array impl: `q[rear++] = x` on insert; `front++` on delete. Simple (linear) queue suffers from **unused space creeping forward** — after many operations the queue becomes "full" although cells before `front` are free.',
              '**Disadvantages of linear queue:** (i) wasted memory, (ii) cannot reuse freed slots, (iii) false overflow.'
            ]],
            ['h', 'Circular Queue'],
            ['p', 'The rear wraps around: indices computed with **modular arithmetic** — `rear = (rear+1) % MAX`, `front = (front+1) % MAX`. Full when `(rear+1)%MAX == front`; empty when `front == rear`. Reuses all slots.'],
            ['code', 'void enq(int x){ if((rear+1)%MAX==front){printf("FULL");return;}\n    rear=(rear+1)%MAX; q[rear]=x; }\nvoid deq(){ if(front==rear){printf("EMPTY");return;}\n    front=(front+1)%MAX; }\n/* queue full condition: front=0 and rear=MAX-1 (after wrap) */'],
            ['h', 'De-Queue (double-ended queue)'],
            ['ul', [
              'Insertion **and** deletion possible at **both ends**.',
              '**Input-restricted deque:** insertion only at one end, deletion at both.',
              '**Output-restricted deque:** deletion only at one end, insertion at both.'
            ]],
            ['kp', 'Queue = **FIFO**; element removed from **front**; circular queue solves wasted space using `% MAX`; deque allows both-end operations.'],
            ['exam', 'Dec 2017/2018: “disadvantages of linear queue”, “advantages of circular queue”, “explain deque and its types”; Jun 2022: reverse polish notation MCQ.']
          ]
        },
        {
          id: 'c5u2t4', title: 'Applications of queues: Round Robin, BFS, printers; priority queue',
          video: 'queue applications round robin CPU scheduling priority queue tutorial',
          body: [
            ['ul', [
              '**Round-Robin CPU scheduling** — each process gets a fixed time slice from the ready queue, then re-queued at the rear — the classic OS application.',
              '**BFS traversal**, printer spooling, job scheduling, message buffers, paging/FIFO page replacement.',
              '**Priority queue** — a queue where each element has a priority; the **highest-priority** element is dequeued (not strictly FIFO). Implemented via sorted array, linked list, or **heap** (most efficient).',
              'Applications of stack: function calls, undo, expression evaluation, backtracking, recursion implementation, bracket matching.'
            ]],
            ['kp', 'Round Robin uses a **circular queue**. Priority queue violates pure FIFO — served by priority.'],
            ['exam', 'Jun 2022: applications of queue (2 marks); Dec 2019: “what is a priority queue?”; Mar 2023: priority queue with applications.']
          ]
        },
        {
          id: 'c5u2t5', title: 'Recursion: GCD, Tower of Hanoi & memory stack',
          video: 'recursion tower of hanoi gcd recursive algorithm stack memory',
          body: [
            ['p', 'Recursion = function calling itself with a smaller sub-problem until a **base case**. Implemented internally using the **system stack of stack frames** (return addresses + locals).'],
            ['code', '/* GCD by Euclid */\nint gcd(int a, int b){ return b==0 ? a : gcd(b, a%b); }\n\n/* Tower of Hanoi: move n discs s->d using aux */\nvoid hanoi(int n, char s, char d, char a){\n    if (n==0) return;\n    hanoi(n-1, s, a, d);\n    printf("Move %d from %c to %c\\n", n, s, d);\n    hanoi(n-1, a, d, s);\n}'],
            ['ul', [
              'GCD: `gcd(a,b)=gcd(b, a mod b)`, base `gcd(a,0)=a` — O(log min(a,b)).',
              'Tower of Hanoi: **2ⁿ − 1 moves**; recursion splits into (n−1) + 1 + (n−1).',
              'Every recursive definition needs a base case else **stack overflow**.',
              'Recursion vs iteration: recursion is elegant for self-similar problems; iteration is faster and memory-light.'
            ]],
            ['kp', 'Tower of Hanoi takes **2ⁿ−1** moves; recursion uses the **stack**; GCD = Euclid with modulus.'],
            ['exam', 'Lab requires GCD, factorial, Ackermann, Tower of Hanoi (any two) — Dec 2019 asks Ackermann value A(1,4); Jun 2022 asks recursive GCD program.']
          ]
        }
      ],
      pyq: [
        { q: 'What are the operations that can be performed on a stack? Write PUSH and POP algorithms with array implementation.', marks: 6, year: 'Dec 2017 / Mar 2023', type: 'subjective',
          a: [
            'Operations: **PUSH** (insert at top), **POP** (delete from top), **PEEK/PEEP** (view top), `isEmpty`, `isFull`, sometimes `display`.',
            '```c\nvoid push(int x) {\n  if (top == MAX-1) { printf("Stack Overflow"); return; }\n  st[++top] = x;\n}\nint pop() {\n  if (top == -1) { printf("Stack Underflow"); return -1; }\n  return st[top--];\n}\n```',
            'Initial `top = -1`. PUSH increments then stores (`++top`); POP returns then decrements (`top--`). Both check overflow/underflow first.'
          ] },
        { q: 'Evaluate the postfix expression: 4 2 3 * 3 - 8 4 / + +', marks: 4, year: 'Dec 2018', type: 'program',
          a: [
            'Scan left → right, push operands, apply each operator to the top two:',
            '1. push 4, 2, 3. 2. `*` → 2×3=6 → stack: 4, 6. 3. push 3 → 4, 6, 3. 4. `-` → 6−3=3 → 4, 3. 5. push 8, 4 → 4, 3, 8, 4. 6. `/` → 8÷4=2 → 4, 3, 2. 7. `+` → 3+2=5 → 4, 5. 8. `+` → 4+5=**9**.',
            '**Answer: 9**'
          ] },
        { q: 'Write the prefix form of the expression (A+B*C)-(D/E). Also convert to postfix.', marks: 4, year: 'Dec 2017 / Dec 2021', type: 'subjective',
          a: [
            'Postfix: `A B C * + D E / -`',
            'Prefix: `- + A * B C / D E`',
            'Method: convert by fully parenthesising by precedence — `((A+(B*C))-(D/E))`, then move each operator before/after its parentheses.'
          ] },
        { q: 'What are the disadvantages of a linear queue? How does circular queue overcome them?', marks: 5, year: 'Dec 2017 / Dec 2021', type: 'subjective',
          a: [
            'Disadvantages: (i) after repeated enq/deq the **front pointer advances**, leaving free cells *before* front that cannot be reused → **wasted memory**; (ii) the queue may report **full even with free space (false overflow)**; (iii) elements shift conceptually — no true wrapping.',
            'Circular queue overcomes this by treating the array as a **ring**: front and rear move with `(ptr+1) % MAX`, so after reaching the end they wrap to index 0 and reuse freed slots — full utilization, no false overflow. Full condition: `(rear+1)%MAX == front`.'
          ] },
        { q: 'Explain input-restricted and output-restricted deque.', marks: 5, year: 'Dec 2017 / Dec 2018', type: 'subjective',
          a: [
            '**Deque** (double-ended queue) allows insertion and deletion at **both** ends.',
            '**Input-restricted deque:** insertion allowed at **one end only**, deletion at **both** ends — used when new data must enter at a fixed point but removal can happen from either side.',
            'Output-restricted deque: insertion at **both** ends, deletion at **one end** — used when output must be FIFO-like but flexible intake.',
            'Both are implemented with circular arrays or doubly linked lists.'
          ] },
        { q: 'Write Insertion and Deletion algorithms for a circular queue.', marks: 8, year: 'Dec 2018 / Dec 2021', type: 'program',
          a: [
            '```c\nvoid insert(int x){\n  if((rear+1)%MAX == front){ printf("Queue full"); return; }\n  if(front == -1) front = 0;              // first element\n  rear = (rear+1) % MAX;\n  q[rear] = x;\n}\nvoid delete(){\n  if(front == -1){ printf("Queue empty"); return; }\n  printf("Deleted %d", q[front]);\n  if(front == rear) front = rear = -1;     // became empty\n  else front = (front+1) % MAX;\n}\n```'
          ] },
        { q: 'Differentiate between an array and a stack.', marks: 4, year: 'Dec 2017 / Dec 2019 / Mar 2023', type: 'subjective',
          a: [
            '1. Array is a **general** collection with access at *any* index (random access); stack restricts access to the **top element only**.',
            '2. Array insert/delete can happen **anywhere**; stack follows **LIFO** — insert & delete only at top.',
            '3. Array: no overflow/underflow concept tied to a pointer; stack needs `top` management with overflow/underflow checks.',
            '4. Stack is an **ADT** that can be *implemented by* an array (or linked list).'
          ] },
        { q: 'What is an algorithm? Give characteristics of a good algorithm.', marks: 4, year: 'Dec 2017 / Jun 2022', type: 'subjective',
          a: [
            'An **algorithm** is a finite, ordered sequence of unambiguous instructions that solves a problem in a finite amount of time, given valid input.',
            'Characteristics: **finiteness** (terminates), **definiteness** (each step precisely defined), **input** (0 or more), **output** (1 or more, related to input), **effectiveness** (basic operations feasible), plus desirable: generality, clarity, efficiency.'
          ] },
        { q: 'What is the data structure used to perform recursion and why?', marks: 3, year: 'Dec 2019', type: 'short',
          a: ['A **stack** (the system call stack). Each recursive call pushes a frame (parameters, locals, return address); the most recent call must complete first — exactly **LIFO** behaviour. When the base case returns, frames pop off one by one.'] },
        { q: 'Differentiate between circular queue and ordinary queue. What is a circular linked list advantage?', marks: 4, year: 'Dec 2019', type: 'subjective',
          a: [
            'Ordinary queue: linear array, front/rear only increase → unused space after dequeue → false overflow. **Circular queue:** rear wraps via `% MAX` → all slots reusable, uniform O(1) operations.',
            '**Circular linked list:** the last node points back to the first — (i) any node can be a starting point, (ii) traversing a list needs no NULL check at the end, (iii) useful for round-robin, (iv) space-efficient for repeated cyclic access.'
          ] },
        { q: 'Why large value of M (possible branches of each node) needed in a B-tree? B-tree of order 2 is a full binary tree — justify.', marks: 4, year: 'Dec 2019', type: 'subjective',
          a: [
            'Large M (order) makes each node hold **many keys**, so the tree becomes **shallow** — fewer disk reads (B-trees are designed for disk storage where I/O is costly), better cache utilization and fewer levels for millions of keys.',
            'Order-2 B-tree: max 1 key, 2 children → every internal node has exactly 2 children → by definition a **full binary tree** — hence the statement is true.'
          ] },
        { q: 'Create an AVL tree from: 16, 27, 9, 1, 12, 34, 28, 4, 25, 3 (Dec 2017) / 10, 20, 30, 25, 27, 7, 4, 23, 26, 21 (Dec 2019)', marks: 6, year: 'Dec 2017 / Dec 2019', type: 'program',
          a: [
            'Insert in order, checking **balance factor (BF = height(left) − height(right))** after each insertion; if |BF| > 1, restore with rotations:',
            '**LL** → single right rotation; **RR** → single left rotation; **LR** → left then right; **RL** → right then left.',
            'Example (10, 20, 30): insert 10, 20 → right-heavy; insert 30 → RR imbalance at 10 → **left rotation** gives 20 as root with 10 left, 30 right. Continue for the full sequence, applying LR/RL for 25, 27 etc.',
            'Purpose of AVL: keep height O(log n) so search/insert/delete stay O(log n).'
          ] }
      ],
      extra: [
        { q: 'Write an algorithm to convert infix expression to postfix using stack (with example trace).', marks: 8, type: 'revision',
          a: ['Algorithm as listed in topic: scan → operands output → `(` push → `)` pop till `(` → operators: pop higher/equal precedence then push → end: pop all. Trace `(A+B)*C`: `(`push; A out; `+` push; B out; `)` → pop `+`; `*` push (lower than… `+` popped already); C out; end pop `*` → `AB+C*`.'] },
        { q: 'Write a program to check balanced parentheses using stack.', marks: 6, type: 'revision',
          a: ['Scan string: push `(`,`[`,`{` on opening; on closing check top matches (else unbalanced) and pop. At end stack must be empty. O(n) time.'] },
        { q: 'What is stack overflow and stack underflow? How do they occur?', marks: 4, year: 'Jan 2024', type: 'revision',
          a: ['**Overflow:** PUSH on a full stack (more calls than stack size / MAX elements). **Underflow:** POP/PEEK on an empty stack. Both prevented by `isFull()`/`isEmpty()` checks. In recursion, excessive depth causes runtime stack overflow.'] },
        { q: 'Draw the queue state: add A..F, delete two, add G, add 4, delete four, add M (Jan 2024 pattern).', marks: 6, type: 'revision',
          a: ['Track front/rear each step: after A–F → [A B C D E F]; after 2 deletes → [C D E F] (front at C); add G → [C D E F G]; add 4 → [C D E F G 4]; delete four → [G 4]; add M → [G 4 M]. Show array cells with front/rear indices at each stage.'] },
        { q: 'Convert the expression ((A + B) * C - (D - E) % (F + G)) to prefix and postfix.', marks: 5, year: 'Dec 2019', type: 'revision',
          a: ['Fully parenthesise by precedence, then: **Postfix:** `A B + C * D E - F G + % -`  **Prefix:** `- * + A B C % - D E + F G` (apply operators outward-in).'] },
        { q: 'Write a recursive function to calculate GCD; also give iterative version.', marks: 5, year: 'Mar 2023', type: 'revision',
          a: ['Recursive: `gcd(a,b) = b==0 ? a : gcd(b, a%b)`. Iterative: `while(b){ t=a%b; a=b; b=t; } return a;` — both O(log min(a,b)).'] },
        { q: 'What is the difference between a queue and a stack in terms of CPU usage?', marks: 2, type: 'revision',
          a: ['Stacks implement **function calls/recursion** (LIFO — most recent call first); queues implement **process scheduling/BFS** (FIFO — oldest request served first).'] }
      ]
    },
    /* ===== UNIT 3 ===== */
    {
      id: 'u3', no: 3, title: 'Linked Lists', hours: 15, module: 'B',
      topics: [
        {
          id: 'c5u3t1', title: 'Singly linked list: memory representation & insert/delete operations',
          video: 'singly linked list insert delete operations C program tutorial',
          body: [
            ['p', 'A **linked list** is a linear DS where elements (**nodes**) are stored at *non-contiguous* locations and connected via **pointers**. Each node = `data + next pointer`.'],
            ['code', 'struct node {\n    int data;\n    struct node *next;\n};\nstruct node *head = NULL;'],
            ['ul', [
              '**Representation in memory:** nodes scattered; only links define order; `head` points to the first node; last node\'s next = NULL.',
              'Advantages over arrays: **dynamic size**, cheap **insert/delete** (no shifting), no wasted pre-allocated space.',
              'Disadvantages: **no random access** (O(n) to reach i-th node), extra pointer memory, poor cache locality.',
              'Operations need **pointer manipulation** — careful handling of `prev`, `curr`, `next` to avoid losing links.'
            ]],
            ['h', 'Insertion (three positions)'],
            ['ol', [
              '**At beginning:** `new->next = head; head = new;`',
              '**In between (after node `p`):** `new->next = p->next; p->next = new;`',
              '**At end:** traverse to last `t` (while `t->next`), then `t->next = new; new->next = NULL;`'
            ]],
            ['h', 'Deletion (three positions)'],
            ['ol', [
              '**First:** `temp = head; head = head->next; free(temp);`',
              '**In between (after `p`):** `temp = p->next; p->next = temp->next; free(temp);`',
              '**Last:** traverse to second-last `p`, `free(p->next); p->next = NULL;`'
            ]],
            ['kp', 'Insert/delete only change **links** — O(1) if position known, O(n) to reach the position. Always free deleted nodes to avoid leaks.'],
            ['exam', 'Repeatedly asked: “algorithm to add an item after a given node / count nodes / delete item from queue-like list” — Dec 2017, Dec 2018, Dec 2021, Jun 2022.']
          ]
        },
        {
          id: 'c5u3t2', title: 'Circular linked list: operations (insert/delete at all positions)',
          video: 'circular linked list insert delete operations tutorial',
          body: [
            ['p', 'In a **circular linked list**, the **last node points back to the first** (no NULL at the end). A **circular doubly linked list** also keeps `prev` links with the first node\'s prev = last.'],
            ['ul', [
              '**Insert at beginning:** find last (or keep a `tail` pointer): `new->next = head; tail->next = new; head = new;`',
              '**Insert at end:** `tail->next = new; new->next = head; tail = new;`',
              '**Delete first:** `head = head->next; tail->next = head;` (free old head).',
              '**Delete last:** traverse to second-last `p` (until `p->next->next == head`), `p->next = head; free(tail); tail = p;`',
              'Traversal: do `do { … p = p->next; } while (p != start);` — never rely on NULL.'
            ]],
            ['kp', 'Circular list: **last→first link**; traversal stops when reaching the *starting* node; great for round-robin.'],
            ['exam', 'Dec 2017: “operations on circular single linked list — add/delete first, in-between, end”.']
          ]
        },
        {
          id: 'c5u3t3', title: 'Doubly linked list & circular doubly linked list operations',
          video: 'doubly linked list insert delete operations advantages tutorial',
          body: [
            ['p', 'Each node has **three fields:** `prev | data | next`. Enables **bidirectional traversal** and O(1) deletion given the node pointer.'],
            ['ul', [
              '**Insert after p:** `new->next = p->next; new->prev = p; if (p->next) p->next->prev = new; p->next = new;`',
              '**Delete node t:** `t->prev->next = t->next; if (t->next) t->next->prev = t->prev; free(t);`',
              '**Circular doubly:** `head->prev = tail` and `tail->next = head` — complete ring.',
              'Advantages: easier deletion (no need of previous pointer traversal), backward traversal, can start anywhere.',
              'Disadvantage: **two pointers per node** → more memory.'
            ]],
            ['kp', 'Doubly = `prev + data + next`; delete is O(1) with node pointer; circular doubly closes the ring both ways.'],
            ['exam', 'Dec 2017: “advantages of doubly linked list”; advantages of circular linked list asked Dec 2018/2021.']
          ]
        },
        {
          id: 'c5u3t4', title: 'Linked list representation of stacks & queues; header linked lists; polynomial lists',
          video: 'linked list implementation stack queue header linked list polynomial representation',
          body: [
            ['h', 'Stack / Queue by linked list'],
            ['ul', [
              '**Stack:** `push` = insert at head O(1); `pop` = delete head O(1) — no fixed size limit (only memory).',
              '**Queue:** `enqueue` = insert at tail; `dequeue` = delete at head — with a `tail` pointer both ends are O(1).'
            ]],
            ['h', 'Header (dummy) node'],
            ['p', 'A **header/dummy node** holds no meaningful data and sits before the first real node — it **unifies edge cases**: insert/delete at the beginning then behave like the middle case, no special `head == NULL` handling for first-element ops.'],
            ['h', 'Polynomial representation'],
            ['code', '/* 3x^5 + 2x^3 - 5x + 2  ->  nodes (coeff, exp) linked by power order */\nstruct poly { int coeff, exp; struct poly *next; };\n/* stored in decreasing powers: (3,5) -> (2,3) -> (-5,1) -> (2,0) */'],
            ['p', 'Addition of two polynomial lists: merge by comparing exponents, adding coefficients of equal powers — O(m+n).'],
            ['kp', 'Header node removes special-casing of first node; polynomial = list of (coeff, exp) pairs ordered by power.'],
            ['exam', 'Jan 2024: “use of header node” + “linked representation of 3x⁵+2x³−5x+2”; Jun 2022: polynomial linked list 6 marks.']
          ]
        },
        {
          id: 'c5u3t5', title: 'Algorithms: append, display, count, reverse a linked list',
          video: 'linked list algorithm append display count reverse program C',
          body: [
            ['code', '/* append at end */\nvoid append(int x){\n  struct node *n = malloc(sizeof *n), *t = head;\n  n->data = x; n->next = NULL;\n  if (!head) { head = n; return; }\n  while (t->next) t = t->next;\n  t->next = n;\n}\n/* count nodes */\nint count(){ int c=0; struct node *t=head; while(t){c++; t=t->next;} return c; }\n/* reverse iteratively */\nvoid reverse(){\n  struct node *p=NULL, *c=head, *nx;\n  while(c){ nx=c->next; c->next=p; p=c; c=nx; }\n  head = p;\n}'],
            ['ul', [
              'Display: traverse `while(p){ printf; p = p->next; }`.',
              'Reverse can also be **recursive**: reverse(head->next) then fix links — uses stack.',
              'Merge two sorted lists: compare heads, attach smaller, advance — standard problem.',
              'Reverse in place with 3 pointers — O(n) time, O(1) space.'
            ]],
            ['exam', 'Dec 2017: “algorithms to append an item + display the list (4+3)”; Dec 2018/2021: “reverse a linked list” program.']
          ]
        },
        {
          id: 'c5u3t6', title: 'Disadvantages of linked list & comparison with arrays',
          video: 'linked list vs array advantages disadvantages comparison',
          body: [
            ['table', {
              head: ['Feature', 'Array', 'Linked List'],
              rows: [
                ['Size', 'fixed (static)', 'dynamic (grow/shrink)'],
                ['Access', 'O(1) random', 'O(n) sequential'],
                ['Insert/Delete', 'costly (shift) O(n)', 'cheap O(1) at known node'],
                ['Memory', 'contiguous, no extra', 'scattered, + pointer per node'],
                ['Locality', 'cache friendly', 'poor locality'],
                ['Waste', 'may over-allocate', 'no waste, but pointer overhead']
              ]
            }],
            ['kp', 'Linked list **disadvantages:** no random access, extra pointer memory, harder debugging, reverse/traversal only sequential, cache unfriendly.'],
            ['exam', 'Dec 2017: “disadvantages of linked list”; Dec 2019: “advantages of link list over array”.']
          ]
        }
      ],
      pyq: [
        { q: 'Write algorithms to perform the following on a linear singly linked list: (a) add an item after a given node (b) count the number of nodes.', marks: 10, year: 'Dec 2017 / Dec 2018 / Dec 2021', type: 'program',
          a: [
            '```c\nvoid insertAfter(struct node *p, int x){\n  if(!p){ printf("invalid"); return; }\n  struct node *n = (struct node*)malloc(sizeof(struct node));\n  n->data = x;\n  n->next = p->next;   // new node points to what p pointed to\n  p->next = n;         // p now points to new node\n}\nint countNodes(){\n  int c = 0;\n  struct node *t = head;\n  while (t != NULL) { c++; t = t->next; }\n  return c;\n}\n```',
            'Both O(n) (count traverses fully; insertAfter O(1) *given* p, but finding p takes O(n)).'
          ] },
        { q: 'Write algorithms for the following on a singly linked list: (a) append an item (b) display the list.', marks: 7, year: 'Dec 2017', type: 'program',
          a: ['```c\nvoid append(int x){\n  struct node *n = malloc(sizeof(struct node));\n  n->data = x; n->next = NULL;\n  if (head == NULL) { head = n; return; }\n  struct node *t = head;\n  while (t->next != NULL) t = t->next;\n  t->next = n;\n}\nvoid display(){\n  struct node *t = head;\n  while (t != NULL) { printf("%d ", t->data); t = t->next; }\n}\n```'] },
        { q: 'What are the disadvantages of a linked list?', marks: 3, year: 'Dec 2017', type: 'short',
          a: ['1. **No random access** — accessing i-th element needs O(n) traversal. 2. **Extra memory** for pointers in every node. 3. **Not cache-friendly** (scattered memory). 4. Difficult to traverse backward (singly) and debugging pointer errors is harder. 5. Array is better for static, frequently-indexed data.'] },
        { q: 'Define header linked list and circular linked list with examples. Write algorithm to insert a node at the beginning of a singly linked list.', marks: 7, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Header linked list:** contains a special **dummy header node** before real data — simplifies insert/delete by removing first-node special cases.',
            '**Circular linked list:** last node\'s `next` points to the **first** node, forming a circle; traversal stops when back at the start.',
            'Insert at beginning:',
            '```c\nvoid insertFirst(int x){\n  struct node *n = malloc(sizeof *n);\n  n->data = x;\n  n->next = head;   // new points to old head\n  head = n;         // head moves to new\n}\n```'
          ] },
        { q: 'Compare a linked list with a linear array. Which will you prefer and when? Why is doubly linked list more useful than singly?', marks: 8, year: 'Jan 2024', type: 'subjective',
          a: [
            'Array: random access O(1), cache-friendly, fixed size, costly middle insert/delete. Linked list: dynamic, cheap insert/delete at known nodes, but O(n) access and pointer overhead.',
            '**Preference:** array when size known & frequent indexing (e.g. matrix); linked list when size varies & frequent insert/delete (e.g. undo stack, playlists).',
            'Doubly is more useful because: **backward traversal**, **O(1) deletion given node** (no need to find predecessor), easier insertion before a node — at the cost of an extra pointer per node.'
          ] },
        { q: 'Write an algorithm to reverse a linked list.', marks: 6, year: 'Dec 2018 / Dec 2021', type: 'program',
          a: ['```c\nvoid reverse(){\n  struct node *prev = NULL, *curr = head, *next;\n  while (curr != NULL){\n    next = curr->next;   // save next\n    curr->next = prev;   // reverse link\n    prev = curr;         // advance prev\n    curr = next;         // advance curr\n  }\n  head = prev;           // new head\n}\n```', 'Three-pointer technique — O(n) time, O(1) space.'] },
        { q: 'Write a routine to implement queue (insertion and deletion) using linked list.', marks: 6, year: 'Dec 2019', type: 'program',
          a: ['```c\nstruct node { int data; struct node *next; } *front=NULL, *rear=NULL;\nvoid enqueue(int x){\n  struct node *n = malloc(sizeof *n); n->data=x; n->next=NULL;\n  if(!rear){ front=rear=n; return; }   // empty\n  rear->next=n; rear=n;\n}\nint dequeue(){\n  if(!front){ printf("empty"); return -1; }\n  int x = front->data; struct node *t = front;\n  front = front->next; if(!front) rear=NULL;\n  free(t); return x;\n}\n```'] },
        { q: 'Represent the polynomial 3x⁵ + 2x³ − 5x + 2 using a linked list. Why use a header node?', marks: 6, year: 'Jan 2024', type: 'subjective',
          a: ['Nodes store coefficient & exponent linked in decreasing power: `(3,5) → (2,3) → (−5,1) → (2,0) → NULL`. Each node is `struct poly { int coeff, exp; struct poly *next; }`.', '**Header node** provides a stable starting point so insert/delete at the beginning don\'t need to update the external head pointer specially; empty-list checks reduce to one pattern, and algorithms become uniform.'] },
        { q: 'Write a program to merge two sorted linked lists.', marks: 6, year: 'Dec 2019 lab / theory', type: 'program',
          a: ['Compare heads of both lists; repeatedly attach the smaller node to the result and advance that pointer; when one list ends, attach the remainder. Uses a dummy head for simplicity. O(m+n) time.'] },
        { q: 'What is the complexity to delete a node from the end of a singly linked list? (Jun 2022 fill-up)', marks: 1, year: 'Jun 2022', type: 'short',
          a: ['**O(n)** — you must traverse from the head to the *second-last* node to set its `next` to NULL (singly lists cannot go backward). With a tail + parent pointer it could be O(n) still for prev… in plain singly list: O(n).'] }
      ],
      extra: [
        { q: 'Show the difference between singly, circular singly, doubly and circular doubly linked lists (diagram description).', marks: 6, type: 'revision',
          a: ['Singly: nodes with `next` only, ends with NULL. Circular singly: last `next` → first, no NULL. Doubly: `prev` and `next`, both ends NULL. Circular doubly: `head->prev = tail`, `tail->next = head` — a full ring with bidirectional links.'] },
        { q: 'How do you find the middle node of a linked list in one traversal?', marks: 4, type: 'revision',
          a: ['**Slow–fast (tortoise–hare):** `slow = head; fast = head;` move `fast` two steps and `slow` one step; when `fast` reaches the end, `slow` is at the middle — O(n) time, O(1) space.'] },
        { q: 'Write a program to detect a loop in a linked list.', marks: 5, type: 'revision',
          a: ['Floyd\'s cycle algorithm: slow (1 step) & fast (2 steps); if they ever meet, a loop exists; to find entry, reset one pointer to head and move both one step — they meet at the loop start.'] },
        { q: 'Program: insert a new node after a desired node and delete a node before a desired node.', marks: 6, type: 'revision',
          a: ['Insert-after is direct (`new->next = p->next; p->next = new`). Delete-before requires traversing from head to the node whose `next` is the target (singly: O(n) search for predecessor), then relink and free.'] },
        { q: 'What is an adjacency list representation of a linked-list-based graph?', marks: 3, type: 'revision',
          a: ['An array where each index (vertex) holds a linked list of its adjacent vertices — memory O(V+E), better than adjacency matrix O(V²) for sparse graphs.'] },
        { q: 'Concatenate two linked lists — write logic.', marks: 4, type: 'revision',
          a: ['Traverse list A to its last node, then `lastA->next = headB` — O(len A). If a tail pointer is maintained, O(1). Handle the case where A is empty (`head = headB`).'] }
      ]
    },
    /* ===== UNIT 4 ===== */
    {
      id: 'u4', no: 4, title: 'Non-Linear Data Structures — Trees & Graphs', hours: 15, module: 'C',
      topics: [
        {
          id: 'c5u4t1', title: 'Trees: basic terminology, definitions & types of binary trees',
          video: 'tree terminology binary tree types full complete perfect balanced tutorial',
          body: [
            ['h', 'Basic terminology'],
            ['ul', [
              '**Node:** element of a tree. **Root:** top node (no parent) — a tree has exactly one.',
              '**Parent / child / sibling / leaf (terminal) / internal node.**',
              '**Degree of node:** number of children. **Degree of tree:** max node degree.',
              '**Level:** root at level 0 (or 1 — state convention). **Depth/Height:** longest root-to-node path (height of leaf = 0).',
              '**Forest:** collection of disjoint trees.'
            ]],
            ['h', 'Binary tree'],
            ['p', 'A tree in which **every node has at most 2 children** (left & right).'],
            ['ul', [
              '**Types:** *full* (0 or 2 children), *complete* (all levels filled except possibly last, left-justified), *perfect* (all leaves same depth, full), *skewed* (each node one child — like a list), *balanced* (height ≈ log n).',
              'Properties: max nodes at level i = **2ⁱ**; max nodes in height h = **2ʰ⁺¹ − 1**; min height for n nodes = ⌈log₂(n+1)⌉−1; a binary tree with n nodes has **n+1 NULL links** (extra NULLs = n+1).',
              'Degree of a **leaf = 0**; total nodes at nth level = 2ⁿ (PYQ convention with root at level 0/1 varies — read the options).'
            ]],
            ['kp', 'Binary tree: max 2 children/node; nodes at level i ≤ 2ⁱ; **n nodes → n+1 NULL pointers**; leaf degree = 0.'],
            ['exam', 'Dec 2017 MCQs: “degree of leaf = 0”, “total nodes at nth level = 2ⁿ”; Dec 2019: null branches = n+1; Mar 2023: depth of complete tree Dₙ = log₂(n+1).']
          ]
        },
        {
          id: 'c5u4t2', title: 'Binary tree representation: arrays & linked lists; insert/delete',
          video: 'binary tree representation array linked list insertion deletion tutorial',
          body: [
            ['h', 'Array representation'],
            ['ul', [
              'For a **complete** binary tree, store level-order: children of index i are at **2i+1** and **2i+2** (0-based) or 2i, 2i+1 (1-based).',
              'Fast (no pointers) but **wastes space for skewed trees** — up to ~50% empty slots.'
            ]],
            ['h', 'Linked representation'],
            ['code', 'struct tnode { int data; struct tnode *left, *right; };'],
            ['ul', [
              'Flexible, no wasted space, supports all tree shapes; extra 2 pointers per node.',
              '**Preferred** generally — especially for non-complete or dynamic trees.'
            ]],
            ['h', 'Insertion & deletion'],
            ['ul', [
              'Insert (BST): search path, attach new node at empty child position — O(h).',
              'Delete (BST): three cases — leaf (remove), one child (bypass), **two children** (replace with **in-order successor/predecessor**, then delete that).',
              'General binary tree insertion needs level-order (queue) traversal to find the first empty slot.'
            ]],
            ['kp', 'Array = index arithmetic (great for complete trees); linked = pointers (general case). BST delete with 2 children uses in-order successor.']
          ]
        },
        {
          id: 'c5u4t3', title: 'Tree traversals: inorder, preorder, postorder, level order',
          video: 'binary tree traversals inorder preorder postorder examples',
          body: [
            ['ul', [
              '**Preorder (N-L-R):** visit node, then left, then right — used to *copy/serialize* a tree; prefix expression generation.',
              '**Inorder (L-N-R):** left, node, right — for **BST gives sorted order** (key property!), used for infix expressions.',
              '**Postorder (L-R-N):** left, right, node — used to *delete/free* a tree, postfix expressions, evaluating arithmetic trees.',
              '**Level-order:** breadth-first using a **queue**.'
            ]],
            ['code', 'void inorder(struct tnode *r){ if(r){ inorder(r->left); printf("%d ", r->data); inorder(r->right);} }\nvoid preorder(struct tnode *r){ if(r){ printf("%d ", r->data); preorder(r->left); preorder(r->right);} }\nvoid postorder(struct tnode *r){ if(r){ postorder(r->left); postorder(r->right); printf("%d ", r->data);} }'],
            ['p', '**Example:** tree with root A, left B, right C, B\'s children D,E → inorder `D B E A C`, preorder `A B D E C`, postorder `D E B C A`.'],
            ['kp', 'Inorder of **BST = sorted**. Preorder = NLR, Inorder = LNR, Postorder = LRN. All traversals are O(n).'],
            ['exam', 'Dec 2019: reconstruct tree from inorder+preorder (given); Dec 2018/2021: same; Jun 2022: post-order of given tree.']
          ]
        },
        {
          id: 'c5u4t4', title: 'BST: definition, search, insert, delete, complexity',
          video: 'binary search tree insert search delete complexity tutorial',
          body: [
            ['p', 'A **Binary Search Tree** is a binary tree where for every node: **all keys in the left subtree < node key < all keys in the right subtree** (duplicates handled by policy).'],
            ['ul', [
              '**Search:** compare, go left/right — O(h). With balanced tree h = O(log n); worst case (sorted input) h = O(n) (degenerates to a list).',
              '**Insert:** search until a NULL child, attach there.',
              '**Delete:** leaf → remove; one child → replace with that child; two children → replace with **in-order successor** (smallest in right subtree) or predecessor, then delete it from the subtree.',
              'In-order traversal of BST → **ascending sorted sequence**.'
            ]],
            ['code', 'struct tnode *search(struct tnode *r, int k){\n  if(!r || r->data==k) return r;\n  return k < r->data ? search(r->left, k) : search(r->right, k);\n}'],
            ['kp', 'BST property: **left < root < right** recursively. Inorder → sorted. Worst-case search O(n) (skewed), average O(log n).'],
            ['exam', 'Dec 2017/2019/2021: “Define BST with example”; worst-case BST search = O(n) MCQ (Dec 2018); build BST from preorder 10,5,1,7,… (Jun 2022).']
          ]
        },
        {
          id: 'c5u4t5', title: 'AVL trees: balance factor, rotations & construction',
          video: 'AVL tree balance factor rotations LL RR LR RL construction',
          body: [
            ['p', 'An **AVL tree** (Adelson-Velsky & Landis) is a **self-balancing BST** where the **balance factor** of every node is in {−1, 0, +1}. `BF = height(left subtree) − height(right subtree)`.'],
            ['ul', [
              'After insertion/deletion, update heights bottom-up; if |BF| > 1 at any node → **rotate** to rebalance.',
              '**RR imbalance** (right-right) → **single LEFT rotation** at the unbalanced node.',
              '**LL** → single **RIGHT** rotation.',
              '**LR** → left rotation on left child, then right rotation on the node.',
              '**RL** → right rotation on right child, then left rotation on the node.',
              'Guarantees height = O(log n) → search/insert/delete always O(log n).'
            ]],
            ['code', '/* insert 10, 20, 30 -> RR case at 10 -> left rotation:\n       10              20\n         20    ==>   10    30\n           30                       */'],
            ['kp', 'AVL keeps **BF ∈ {−1,0,1}** with 4 rotation cases: LL→R, RR→L, LR→LR, RL→RL.'],
            ['exam', 'Dec 2017/2018/2019/2021 all ask: “Create an AVL tree from the given sequence” (6 marks) — memorise rotation cases.']
          ]
        },
        {
          id: 'c5u4t6', title: 'B-Trees: definition, properties & importance',
          video: 'B-tree order m insertion splitting properties tutorial',
          body: [
            ['p', 'A **B-tree of order m** is a self-balancing tree for **disk/storage systems** where each node can have **at most m children** and **at most m−1 keys** (min ⌈m/2⌉−1 keys, except root).'],
            ['ul', [
              'All leaves at the **same level**; keys in each node sorted.',
              'A node with k keys has k+1 children.',
              'Insertion may **split** a full node upward; deletion may **merge/borrow** (redistribute) — tree stays balanced.',
              '**Why large M:** fewer levels → fewer disk I/Os; each read fetches more keys (batch efficiency).',
              'Used in file systems & databases (e.g. ext4, NTFS, MySQL indexes).'
            ]],
            ['kp', 'B-tree order m: max m children, max m−1 keys, min ⌈m/2⌉ children (non-root); all leaves at same depth — minimises disk seeks.'],
            ['exam', 'Dec 2019: “why large M needed”; construct order-5 B-tree from given sequence (6 marks).']
          ]
        },
        {
          id: 'c5u4t7', title: 'Graphs: terminology, representations (set/matrix/list) & traversals BFS/DFS',
          video: 'graph terminology adjacency matrix adjacency list BFS DFS traversal tutorial',
          body: [
            ['h', 'Terminology'],
            ['ul', [
              '**Graph G = (V, E)** — vertices (nodes) + edges. **Directed** (arrow) vs **undirected**.',
              '**Path:** sequence of vertices joined by edges. **Cycle:** path returning to start. **Simple path:** no repeated vertices.',
              '**Connected:** path exists between every pair. **Complete graph:** every pair connected (edges = n(n−1)/2 undirected).',
              '**Degree** of vertex = #incident edges; sum of degrees = **2|E|** (handshaking lemma — PYQ MCQ).',
              '**DAG:** directed acyclic graph. **Spanning tree:** connected acyclic subgraph covering all vertices (n−1 edges).'
            ]],
            ['h', 'Representations'],
            ['ul', [
              '**Adjacency matrix:** n×n matrix, `A[i][j]=1` if edge. Memory **O(n²)** — good for dense graphs; edge check O(1).',
              '**Adjacency list (set/linked):** array of lists of neighbours. Memory **O(n+e)** — best for sparse.',
              '**Edge list / set of edges:** simple list of (u,v) pairs.'
            ]],
            ['h', 'Traversals'],
            ['ul', [
              '**BFS (Breadth-First):** explore level by level using a **queue**; marks visited — finds shortest path in unweighted graphs.',
              '**DFS (Depth-First):** go as deep as possible using **stack/recursion**; backtracks — used for cycle detection, topological sort, components.',
              'Both O(V+E). BFS uses queue; DFS uses stack — a favourite MCQ.'
            ]],
            ['kp', 'Adjacency matrix = O(V²) memory; list = O(V+E). **BFS→queue, DFS→stack**. Sum of degrees = 2E. Preorder traversal ≡ DFS order (PYQ).'],
            ['exam', 'Dec 2017: “perform DFS and BFS on given graph, take node 1 as start”; “how graphs represented in memory”; Dec 2018/2021: same style; Jun 2022: BFS complexity fill-up.']
          ]
        }
      ],
      pyq: [
        { q: 'Construct a binary tree where inorder and preorder traversals produce: Inorder: D G B H E A F I C — Preorder: A B D G E H C F I.', marks: 6, year: 'Dec 2019 / Dec 2021', type: 'program',
          a: [
            '**Method:** preorder gives the root first; find it in inorder → left subtree (before) and right subtree (after); recurse.',
            '1. Root **A**; inorder left = D G B H E, right = F I C.',
            '2. Preorder next **B** (root of left): inorder-left-of-B = D G, right = H E.',
            '3. **D**: left empty, right **G**. **E** (after H): with H left of E… continuing: B\'s right subtree root **E**, with left **H**, right empty; A\'s right subtree root **C**, left = F I (root F, right I).',
            'Resulting tree: `A(B(D(.,G), E(H,.)), C(F(.,I), .))` — draw it: A top; left B, right C; B left D (D right G), B right E (E left H); C left F (F right I).',
            '**Postorder of the tree: G D H E B I F C A**'
          ] },
        { q: 'What is a Binary Search Tree (BST)? Show the structure after inserting 10, 25, 32, 4, 15, 35, 11, 22 in that order. Find its height.', marks: 8, year: 'Mar 2023', type: 'program',
          a: [
            'BST = every node\'s left subtree keys < node < right subtree keys.',
            'Insertions: 10 (root) → 25 (right of 10) → 32 (right of 25) → 4 (left of 10) → 15 (left of 25) → 35 (right of 32) → 11 (left of 15) → 22 (right of 15).',
            'Structure: root 10; L=4, R=25; 25: L=15, R=32; 15: L=11, R=22; 32: R=35.',
            'Height (root level 0): longest path 10→25→15→22 = 3 → **height 3** (or 4 if counting nodes — state your convention).'
          ] },
        { q: 'Create an AVL tree from: 10, 20, 30, 25, 27, 7, 4, 23, 26, 21.', marks: 6, year: 'Dec 2019', type: 'program',
          a: [
            'Step-by-step with rotations: insert 10, 20 → 10(R20). Insert 30 → RR at 10 → **left rotate** → 20 root (10, 30). Insert 25 → left of 30. Insert 27 → 25 right-child triggers **RL** at 20 region → rotate to keep balance (20 root, 10, 25; 25 has 30 with 27 left… follow RL: rotate 30 left then 20 right as needed).',
            'Continue: 7, 4 (LL at 10 → right rotation), 23, 26, 21 (LR/RL local rotations).',
            'Final: check every node has BF ∈ {−1,0,1}. Exam tip: show tree after EACH insertion to get full marks.'
          ] },
        { q: 'Perform DFS and BFS on the given graph (take node 1 as start) and write the traversal sequence.', marks: 8, year: 'Dec 2017', type: 'program',
          a: [
            '**BFS (queue):** start 1 → visit 1, enqueue neighbours (2,3) → visit 2, enqueue 4 → visit 3, enqueue 5 → visit 4 … sequence like **1 2 3 4 5** (depends on graph — follow adjacency order level by level).',
            '**DFS (stack/recursion):** start 1 → go to first neighbour 2 → from 2 to its unvisited neighbour (e.g. 4) → backtrack → then 3 → 5: sequence like **1 2 4 3 5**.',
            'BFS uses a **queue** and visits by levels; DFS uses **stack/recursion** and goes deep first. Both mark visited to avoid repeats; complexity O(V+E).'
          ] },
        { q: 'How are graphs represented inside a computer\'s memory? Which method do you prefer and why?', marks: 8, year: 'Dec 2017 / Jan 2024', type: 'subjective',
          a: [
            '1. **Adjacency matrix:** n×n 2D array; `M[i][j] = weight/1` if edge exists. O(V²) memory; O(1) edge query; good for dense graphs.',
            '2. **Adjacency list:** array of V linked lists (or sets); each list holds neighbours of that vertex. O(V+E) memory; best for sparse graphs (most real graphs are sparse).',
            '3. **Edge list:** array of (u,v) pairs — simple, used in algorithms like Kruskal.',
            '**Preference: adjacency list** — uses less memory for sparse graphs (typical), iterates neighbours efficiently; matrix only preferred when the graph is dense or frequent edge-existence checks are needed.'
          ] },
        { q: 'Which data structure is used for BFS and DFS? What is preorder in a tree equivalent to?', marks: 4, year: 'Dec 2017 / Dec 2018', type: 'short',
          a: ['**BFS uses a QUEUE**; **DFS uses a STACK** (or recursion stack). Preorder traversal of a tree is equivalent to a **depth-first search (DFS)** order of the tree (root first, then deep) — MCQ answer: (a) Depth first search.'] },
        { q: 'How many null branches are there in a binary tree with 20 nodes?', marks: 3, year: 'Dec 2019', type: 'short',
          a: ['A binary tree with n nodes has exactly **n + 1** null (external) pointers → **21** for 20 nodes. (Each node has 2 links = 40 total; n−1 links point to children; remaining 40−19 = 21 are NULL.)'] },
        { q: 'What is the purpose of AVL trees? Discuss the advantages of an AVL tree.', marks: 4, year: 'Dec 2017 / Dec 2019', type: 'subjective',
          a: ['AVL trees keep the BST **height-balanced** so that worst-case height stays O(log n), preventing the degeneration of BST into a linked list (which makes operations O(n)).', 'Advantages: guaranteed O(log n) search/insert/delete; fast lookups; self-adjusting without programmer intervention; in-order traversal still gives sorted order.'] },
        { q: 'Write an algorithm to insert a node in an AVL tree. Prove max nodes in binary tree of height k is 2^(k+1) − 1.', marks: 7, year: 'Dec 2019', type: 'subjective',
          a: [
            '**Insert:** (1) insert as in BST; (2) update heights of ancestors; (3) find first node with |BF|>1; (4) determine case LL/LR/RR/RL from child BF; (5) apply rotations; done.',
            '**Proof:** by induction. h=0 → 1 node = 2¹−1 ✓. Assume max nodes N(k)=2^(k+1)−1. For height k+1, root + two subtrees of max height k → N(k+1) = 1 + 2·N(k) = 1 + 2(2^(k+1)−1) = **2^(k+2) − 1**. Hence max nodes of height k = 2^(k+1) − 1.'
          ] },
        { q: 'What is hashing? How does a hash table help faster access? Handle a collision.', marks: 6, year: 'Dec 2017 / Dec 2019 / Jun 2022', type: 'subjective',
          a: [
            '**Hashing:** mapping a key to an index in a table using a **hash function** `h(key) = key % size` — gives **O(1) average** search (vs O(n)/O(log n)).',
            'The table stores key–value at that index → direct access without comparison chains.',
            '**Collision:** two keys map to the same index. Resolution techniques: (i) **chaining** — each slot holds a linked list; (ii) **open addressing:** *linear probing* (check next slot), *quadratic probing*, *double hashing*; (iii) **rehashing**.',
            'Chaining is simplest and handles load factors > 1; open addressing keeps everything in one array but needs care for deletions (tombstones).'
          ] },
        { q: 'Compare BFS and DFS. State the properties of heap data structure. Construct a max heap from 5, 3, 8, 1, 9, 2, 7.', marks: 8, year: 'Dec 2017 / Dec 2019', type: 'subjective',
          a: [
            '**BFS:** level-order, uses queue, finds shortest path in unweighted graphs, O(V+E), can use more memory (stores a level). **DFS:** depth-wise, uses stack/recursion, better for cycle detection/topological sort, less memory in deep graphs.',
            '**Heap properties:** (i) complete binary tree; (ii) **heap order** — parent ≥ children (max-heap) or ≤ (min-heap).',
            'Build max-heap of 5,3,8,1,9,2,7 (array): start from last non-leaf and heapify → final array **9 5 8 1 3 2 7** (tree: root 9; children 5,8; …). Build time O(n) (bottom-up).'
          ] },
        { q: 'Sort 77, 49, 25, 12, 9, 33, 56, 81 using selection sort showing passes. Write algorithm for insertion sort.', marks: 10, year: 'Dec 2017 / Dec 2021', type: 'program',
          a: [
            '**Selection sort:** each pass finds the minimum of the unsorted portion and swaps it into place:',
            'Pass1: min=9 → swap with 77 → 9 49 25 12 77 33 56 81',
            'Pass2: min=12 → 9 12 25 49 77 33 56 81',
            'Pass3: min=25 → 9 12 25 49 77 33 56 81 (self) … continue: Pass4 min=33 → … 9 12 25 33 77 49 56 81; Pass5 min=49; Pass6 min=56; Pass7 min=77 → final **9 12 25 33 49 56 77 81**.',
            '**Insertion sort algorithm:** for i=1..n−1: `key = a[i]; j = i−1; while (j≥0 && a[j] > key) { a[j+1] = a[j]; j--; } a[j+1] = key;` — O(n²) worst, O(n) best (already sorted), stable, in-place.'
          ] }
      ],
      extra: [
        { q: 'Write an algorithm for Breadth First Search (BFS) and give its complexity.', marks: 6, year: 'Mar 2023', type: 'revision',
          a: ['```\nBFS(s): mark s visited; enqueue s\nwhile queue not empty:\n   u = dequeue\n   for each neighbour v of u:\n      if v not visited: mark visited; enqueue v\n```', 'Complexity **O(V+E)** (adjacency list) / O(V²) (matrix); queue ensures level-order.'] },
        { q: 'Differentiate between a tree and a graph.', marks: 4, type: 'revision',
          a: ['Tree: connected, **acyclic**, n−1 edges, exactly one path between any two nodes, one root. Graph: may have cycles, multiple paths, V edges unbounded, no root (unless rooted tree). A tree is a special case of a connected acyclic graph.'] },
        { q: 'What is a cut vertex? What is the sink of a graph?', marks: 3, year: 'Jun 2022', type: 'revision',
          a: ['**Cut vertex (articulation point):** whose removal **disconnects** the graph. **Sink:** in a directed graph, a vertex with **out-degree 0** (edges only enter).'] },
        { q: 'List all possible non-similar binary trees with four nodes (Jan 2024).', marks: 5, type: 'revision',
          a: ['There are **14** labelled binary trees with 4 nodes (Catalan number C₃ = 5 for shapes; 14 counting structures with distinct arrangements). For “non-similar shapes” the answer depends on convention — count shapes via Catalan C₃ = 5 shapes if nodes are indistinguishable by position… Exam-safe: derive by shape: 1 skewed chain shape variants… state Catalan number C_{n-1} = C₃ = 5 distinct shapes, 14 labelled trees.'] },
        { q: 'What is the use of a threaded binary tree? Advantages?', marks: 4, year: 'Dec 2019', type: 'revision',
          a: ['Threads replace NULL pointers with links to **in-order predecessor/successor** → traversal without recursion/stack (O(1) extra space), faster inorder traversal, wastes no NULL links (n+1 NULLs become threads).'] },
        { q: 'Two ways of representing binary trees in memory? Which do you prefer?', marks: 4, year: 'Dec 2019', type: 'revision',
          a: ['(i) **Array** (index arithmetic — good for complete trees, wastes space otherwise). (ii) **Linked list** (left/right pointers — flexible, no waste). Prefer **linked** for general trees; array only when the tree is complete and static.'] },
        { q: 'Compare BFS and DFS with suitable example and applications.', marks: 5, type: 'revision',
          a: ['BFS (queue): shortest path in unweighted graph, level-order, web crawling, neighbour search. DFS (stack/recursion): topological sort, cycle detection, maze solving, path finding (uses less memory in deep graphs). Example graph traversal sequences differ in order but both visit all vertices once.'] }
      ]
    }
  ]
};
