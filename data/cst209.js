/* CST209 — Algorithms, Revised 2022 syllabus */
window.CST209 = {
  code: 'CST209',
  title: 'Algorithms',
  fullTitle: 'Algorithms',
  credits: 4, hours: 60, category: 'Program Core (PC)',
  aim: [
    'Develop basic concept of Algorithms in Computer Science.'
  ],
  outcomes: [
    'Understand basic notions of time and space complexity of algorithms.',
    'Design basic algorithms for sorting and searching.',
    'Realise graph concepts, Minimum Spanning Tree and shortest path algorithms.',
    'Implement sorting, searching, tree and graph algorithms in a modern programming language.',
    'Understand string sort and how to search a substring within a string.'
  ],
  refs: [
    'Algorithm Design — Jon Kleinberg & Eva Tardos, Pearson',
    'Introduction to Algorithms (CLRS) — Cormen, Leiserson, Rivest & Stein, MIT Press',
    'Design and Analysis of Algorithms — S. Sridhar, Oxford',
    'Fundamentals of Computer Algorithms — Horowitz, Sahani, Rajasekaran',
    'Introduction to the Design and Analysis of Algorithms — Anany Levitin, Pearson',
    'Algorithms in a Nutshell — Heineman, SPD',
    'Design & Analysis of Algorithms — Gajendra Sharma, Khanna Publishing House'
  ],
  units: [
    /* ===== UNIT 1 ===== */
    {
      id: 'u1', no: 1, title: 'Fundamentals of Algorithms', hours: 6, module: 'A',
      topics: [
        {
          id: 'c9u1t1', title: 'Definitions & characteristics of algorithms, examples',
          video: 'what is algorithm characteristics properties examples computer science',
          body: [
            ['p', 'An **algorithm** is a **finite, unambiguous sequence of well-defined instructions** that, given valid input, produces the required output and **terminates** in a finite time. It is independent of any programming language (a recipe for solving a problem).'],
            ['h', 'Characteristics'],
            ['ol', [
              '**Finiteness** — must terminate after a finite number of steps.',
              '**Definiteness** — every step is precisely defined (no ambiguity).',
              '**Input** — zero or more inputs taken from a specified set.',
              '**Output** — one or more outputs, clearly related to the inputs.',
              '**Effectiveness** — operations are basic enough to be done exactly, in finite time (computable).'
            ]],
            ['h', 'Examples'],
            ['ul', [
              'Recipe to make tea; Euclid\'s GCD; binary search; sorting a list; finding the shortest route on a map.'
            ]],
            ['p', 'Also desirable: **generality** (works for a class of inputs), **clarity**, **efficiency** (fast & memory-light).'],
            ['kp', 'Algorithm = finite + definite + input + output + effective. Language-independent; terminates.'],
            ['exam', 'Dec 2017/2018/2021: “What is an algorithm?” (2 marks, most repeated question); Jun 2022 group C: algorithm + complexity.']
          ]
        },
        {
          id: 'c9u1t2', title: 'Data abstraction, sets, multisets, stacks & queues as ADTs',
          video: 'data abstraction ADT set multiset stack queue abstract data type',
          body: [
            ['ul', [
              '**Data abstraction:** focusing on *what* operations do rather than *how* data is stored — hide implementation details behind an interface.',
              '**ADT:** a data type defined by its **behaviour** (operations + semantics), not implementation — e.g. Stack ADT (push/pop/top), Queue (enqueue/dequeue), List, Set, Map.',
              '**Set:** a collection of **distinct** elements with membership test (no duplicates, unordered).',
              '**Multiset (bag):** like a set but **duplicates allowed** — tracks multiplicity (e.g. {1,1,2}).',
              '**Stack:** LIFO ADT. **Queue:** FIFO ADT. Both built on arrays/lists but abstracted by their access rules.',
              'Abstraction enables swapping implementations (array vs linked list) without changing client code.'
            ]],
            ['kp', 'Set = distinct elements; multiset = duplicates allowed; ADT = behaviour without implementation.'],
            ['exam', 'Syllabus lists data abstraction, sets, multisets, stacks, queues under Unit 1 — short-answer favourite (Jun 2022: set vs multiset MCQ on multiplicity 2).']
          ]
        },
        {
          id: 'c9u1t3', title: 'Asymptotic notations: O, Ω, Θ with examples',
          video: 'asymptotic notation big O omega theta notation examples analysis',
          body: [
            ['p', 'Asymptotic notations describe the **growth rate** of a function as n → ∞, ignoring constants and lower-order terms — they measure efficiency independent of machine/speed.'],
            ['table', {
              head: ['Notation', 'Meaning', 'Also called', 'Example'],
              rows: [
                ['**O(g(n))**', 'f(n) grows **no faster than** g(n) — **upper bound**', 'Big-O / worst case', 'n²+5n+3 = O(n²)'],
                ['**Ω(g(n))**', 'f(n) grows **no slower than** g(n) — **lower bound**', 'Big-Omega / best case', 'n²+5n+3 = Ω(n²)'],
                ['**Θ(g(n))**', 'both O and Ω — **tight bound**', 'Big-Theta', 'n²+5n+3 = Θ(n²)']
              ]
            }],
            ['ul', [
              'O provides an **upper bound** (worst-case growth); Ω a **lower bound** (best case); Θ means f grows **exactly like** g.',
              'Common classes: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).',
              'Jun 2022 MCQ: “O-notation provides an asymptotic **upper bound**”; “Ω notation gives the **lower bound**”; “Θ = tight bound”.',
              'Formal definitions: f(n)=O(g(n)) if ∃ c,n₀: f(n) ≤ c·g(n) ∀ n≥n₀.'
            ]],
            ['formula', 'f(n) = O(g(n)) ⇔ ∃ c>0, n₀: f(n) ≤ c·g(n) for all n ≥ n₀  (upper bound)\nf(n) = Ω(g(n)) ⇔ ∃ c>0, n₀: f(n) ≥ c·g(n) for all n ≥ n₀  (lower bound)'],
            ['kp', 'O = upper, Ω = lower, Θ = tight. Drop constants/lower terms: `5n²+3n+7 → O(n²)`.'],
            ['exam', 'Dec 2017/2018/2021 MCQ: “if f(n)=5n²+4n³−8n+100 then f(n)= O(n³)”; Jun 2022: which is asymptotically smallest (log n).']
          ]
        },
        {
          id: 'c9u1t4', title: 'Time & space complexity; best, average & worst case analysis',
          video: 'time space complexity best average worst case analysis examples',
          body: [
            ['ul', [
              '**Time complexity:** count of **primitive operations** (comparisons, assignments) as a function of input size n.',
              '**Space complexity:** memory used by the algorithm (including input, auxiliary & output space).',
              '**Best case:** minimum operations for the friendliest input (e.g. linear search finds first element → Ω(1)).',
              '**Worst case:** maximum operations over all inputs of size n (e.g. key absent or last → O(n)) — the safe guarantee.',
              '**Average case:** expected operations assuming a probability distribution of inputs (e.g. linear search avg n/2 → Θ(n)).'
            ]],
            ['code', '/* count operations: count = 0\n   for (i=1; i<=n; i++)\n      for (j=1; j<=n; j++)\n         count++;        // executes n² times -> O(n²) */'],
            ['p', 'Example — loop `i = i*2` inside `while(i<n)`: i takes 1,2,4,8… → log₂n iterations → **O(log n)** (Jun 2022 asks exactly this).'],
            ['kp', 'Worst case = guaranteed bound; average assumes distribution. Nested loops often multiply, sequential loops add.'],
            ['exam', 'Mar 2023: “find time complexity of while(i<n){i=i*2}” → **O(log n)** (4 marks).']
          ]
        },
        {
          id: 'c9u1t5', title: 'Programming models: divide & conquer, greedy, dynamic programming',
          video: 'divide and conquer greedy dynamic programming paradigm comparison',
          body: [
            ['table', {
              head: ['Paradigm', 'Idea', 'Examples', 'Key property'],
              rows: [
                ['**Divide & Conquer**', 'split into subproblems, solve recursively, combine', 'Merge sort, Quick sort, binary search', 'independent subproblems'],
                ['**Greedy**', 'locally optimal choice at each step', 'Prim\'s, Kruskal\'s, Dijkstra, Huffman', 'greedy-choice property + optimal substructure'],
                ['**Dynamic Programming**', 'store solutions of overlapping subproblems (tabulation/memoisation)', 'Floyd-Warshall, Bellman-Ford, LCS, 0/1 knapsack', 'overlapping subproblems + optimal substructure']
              ]
            }],
            ['ul', [
              '**Divide & conquer:** T(n) = 2T(n/2) + O(n) → O(n log n) (merge sort).',
              '**Greedy:** never reconsiders — works only when local optimal leads to global optimal (MST, Dijkstra).',
              '**DP:** solves each subproblem **once** and reuses results — bottom-up tables; slower than pure greedy sometimes but always correct for overlapping problems.',
              'Jun 2022 MCQ: Quick sort = **divide & conquer**; binary search = divide & conquer.'
            ]],
            ['kp', 'D&C = split+merge; Greedy = local choice; DP = reuse subproblem answers (optimal substructure + overlap).'],
            ['exam', 'Mar 2023 MCQ: DP problem properties = optimal substructure **and** overlapping subproblems.']
          ]
        }
      ],
      pyq: [
        { q: 'What is an algorithm? Explain Big-Oh (O) asymptotic notation.', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            'An **algorithm** is a finite, definite sequence of unambiguous instructions solving a problem — with finiteness, definiteness, input, output, effectiveness.',
            '**Big-O notation:** `f(n) = O(g(n))` means there exist constants c > 0 and n₀ such that **f(n) ≤ c·g(n)** for all n ≥ n₀ — i.e. f grows **no faster than** g. It gives an **asymptotic upper bound** on worst-case growth, ignoring constants/lower terms.',
            'Example: `3n² + 100n + 5 = O(n²)` since for large n, 3n²+100n+5 ≤ 10n² (c=10, n₀ large). Used to compare algorithms independent of hardware.'
          ] },
        { q: 'What is time complexity? Why are time and space complexities important?', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Time complexity** measures the number of primitive operations (comparisons, assignments, arithmetic) an algorithm performs as a function of input size n — expressed asymptotically (O, Ω, Θ).',
            '**Importance:** (i) predicts **scalability** — O(n²) collapses on large inputs while O(n log n) survives; (ii) guides **algorithm selection** among correct solutions; (iii) **space complexity** matters for embedded/memory-limited systems and cache behaviour; (iv) needed for trade-off analysis (time vs memory, e.g. DP uses extra table for speed).'
          ] },
        { q: 'Find the time complexity of: i=1; while(i<n){ printf("CST"); i = i*2; } Explain divide and conquer model.', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            'i takes values 1, 2, 4, 8, …, 2ᵏ < n → the loop runs **log₂n** times → each iteration O(1) → total **Θ(log n)**.',
            '**Divide & Conquer:** (1) **Divide** the problem into smaller subproblems of the same type; (2) **Conquer** solve them recursively (base case stops); (3) **Combine** sub-solutions into the final answer. Examples: merge sort (split halves, sort, merge → O(n log n)), binary search (halve search space → O(log n)), quick sort, Strassen matrix multiply. Recurrence like T(n) = 2T(n/2) + O(n) solves to O(n log n).'
          ] },
        { q: 'Why is the complexity of binary search O(log n)?', marks: 6, year: 'Mar 2023', type: 'subjective',
          a: [
            'Each comparison **halves** the search space: after k comparisons the remaining candidates = n/2ᵏ.',
            'The search ends when 1 element remains: n/2ᵏ = 1 → k = **log₂n**.',
            'Hence at most log₂n comparisons → time complexity **O(log n)** (best Ω(1) if middle is the key; average also Θ(log n)). Exponential shrinking is why log time is so fast: 10⁶ elements → only ~20 comparisons.'
          ] },
        { q: 'What is the best case time complexity? Define Big Theta notation. What is Omega notation with example?', marks: 6, year: 'Jun 2022 / Mar 2023', type: 'subjective',
          a: [
            '**Best case:** the complexity on the most favourable input of size n — e.g. binary search finds the middle element first → Ω(1).',
            '**Big-Theta (Θ):** `f(n) = Θ(g(n))` iff f(n) = O(g(n)) **and** f(n) = Ω(g(n)) — a **tight bound**: f grows exactly like g. Example: `2n+3 = Θ(n)`.',
            '**Omega (Ω):** lower bound — `f(n) = Ω(g(n))` if f(n) ≥ c·g(n) for large n. Example: `n² + n = Ω(n²)` — the algorithm always takes at least proportional to n² (best-case growth).'
          ] },
        { q: 'Define: (i) path (ii) cycle (iii) difference between path and cycle.', marks: 4, year: 'Jun 2022', type: 'short',
          a: ['**Path:** a sequence of vertices where each adjacent pair is connected by an edge, **with no repeated vertices** (simple path). **Cycle:** a path that **starts and ends at the same vertex** (at least one edge). Difference: a cycle closes on itself; a path does not (its endpoints differ or it is trivial).'] },
        { q: 'What is a cut vertex? What is a sink in a graph? Define in-degree.', marks: 4, year: 'Jun 2022', type: 'short',
          a: ['**Cut vertex (articulation point):** a vertex whose removal **disconnects** the graph. **Sink:** a vertex in a directed graph with **out-degree 0** (only incoming edges). **In-degree:** the number of edges **entering** a vertex (out-degree = edges leaving; sum of in-degrees = sum of out-degrees = |E|).'] },
        { q: 'What is the Greedy method? What is linear time sorting? What is a pivot in quick sort?', marks: 4, year: 'Jun 2022', type: 'short',
          a: [
            '**Greedy method:** build the solution by repeatedly choosing the **locally best option**, hoping for a global optimum — works for problems with greedy-choice property + optimal substructure (MST, Dijkstra).',
            '**Linear time sorting:** sorting algorithms running in **Θ(n)** — counting sort, bucket sort, radix sort — they do **not** compare elements pairwise, so they beat the Ω(n log n) comparison bound (by exploiting key structure).',
            '**Pivot** in quick sort: the chosen element around which the array is **partitioned** — elements < pivot go left, ≥ pivot right.'
          ] },
        { q: 'What is data abstraction? What is a multiset?', marks: 3, year: 'Jun 2022', type: 'short',
          a: ['**Data abstraction:** separating *what* a data structure does (operations/behaviour) from *how* it is implemented. **Multiset:** a collection where order doesn\'t matter but **duplicates are allowed**, each element having a multiplicity (e.g. multiset with multiplicity 2 means it appears twice).'] },
        { q: 'What is space complexity? Write the complexity of merge sort.', marks: 4, year: 'Jun 2022', type: 'short',
          a: ['**Space complexity:** total memory (auxiliary + input + output) an algorithm needs as a function of n. **Merge sort:** time **Θ(n log n)** in all cases; auxiliary space **O(n)** for the temporary merge array (in-place merge variants exist but are complex).'] },
        { q: 'Differentiate between a comparison-based sort and linear-time sort. Why can comparison sorts not beat Ω(n log n)?', marks: 5, type: 'revision',
          a: ['Comparison sorts decide order by comparisons → they correspond to decision trees with n! leaves → height ≥ log₂(n!) = Ω(n log n). Non-comparison sorts (count/bucket/radix) use arithmetic on keys (counting occurrences, digits) and can reach Θ(n) but require keys to be integers in a limited range.'] }
      ],
      extra: [
        { q: 'Sort the complexity classes: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ). Give one algorithm for each.', marks: 6, type: 'revision',
          a: ['O(1): array index / hash lookup. O(log n): binary search. O(n): linear search / traversal. O(n log n): merge/heap/quick (average). O(n²): bubble/selection/insertion. O(2ⁿ): naive recursive Fibonacci/subset enumeration.'] },
        { q: 'What is the time complexity of the following? for(i=0;i<n;i++) for(j=i;j<n;j++) arr[j]++', marks: 4, type: 'revision',
          a: ['Iterations = n + (n−1) + … + 1 = n(n+1)/2 → **Θ(n²)** (worst & average; best if n=0).'] },
        { q: 'Define optimal substructure and overlapping subproblems with examples.', marks: 4, type: 'revision',
          a: ['**Optimal substructure:** an optimal solution contains optimal solutions of its subproblems (shortest path subpaths are shortest). **Overlapping subproblems:** the same subproblem recurs many times (Fibonacci computes fib(3) repeatedly) — DP caches results. Both together ⇒ DP applicable (e.g. Floyd-Warshall, LCS).'] },
        { q: 'What is a decision-tree model and why does it imply Ω(n log n) for comparison sorts?', marks: 5, type: 'revision',
          a: ['Each comparison = one internal node with two branches; each permutation of n elements must be a leaf → at least n! leaves → height ≥ log₂(n!) = Θ(n log n) → any comparison-based algorithm needs Ω(n log n) comparisons in the worst case.'] },
        { q: 'What do you mean by a stable sorting technique? Give an example.', marks: 3, year: 'Jun 2022', type: 'revision',
          a: ['A sort is **stable** if elements with **equal keys retain their original relative order** after sorting — e.g. merge sort, insertion sort, bubble sort. Stability matters when sorting by multiple keys (sort by name, then stable sort by city).'] },
        { q: 'What is the significance of the “while (i < n) i *= 2” pattern?', marks: 2, type: 'revision',
          a: ['It is the classic **logarithmic loop** — the counter doubles each iteration, so it runs ⌈log₂n⌉ times → any loop of this shape contributes O(log n) (binary search, heap operations).'] }
      ]
    },
    /* ===== UNIT 2 ===== */
    {
      id: 'u2', no: 2, title: 'Sorting', hours: 16, module: 'A',
      topics: [
        {
          id: 'c9u2t1', title: 'The sorting problem & basic comparison sorts (bubble, selection, insertion)',
          video: 'bubble sort selection sort insertion sort algorithms complexity pass by pass',
          body: [
            ['p', '**Sorting problem:** arrange a sequence of n keys in ascending (or descending) order. It is the backbone of searching, merging and reporting.'],
            ['h', 'Bubble sort'],
            ['ul', [
              'Repeatedly **swap adjacent out-of-order pairs**; largest element "bubbles" to the end each pass.',
              'n−1 passes; early exit if a pass has no swaps (adaptive — O(n) on sorted input).',
              'Time: best O(n) (with flag), avg & worst **O(n²)**; space O(1); **stable**.'
            ]],
            ['code', 'for (i = 0; i < n-1; i++) {\n    swapped = 0;\n    for (j = 0; j < n-1-i; j++)\n        if (a[j] > a[j+1]) { swap(a[j], a[j+1]); swapped = 1; }\n    if (!swapped) break;\n}'],
            ['h', 'Selection sort'],
            ['ul', [
              'Select the **minimum of the unsorted portion** and swap it into the next position.',
              'Exactly **n−1 comparisons per pass** regardless of input → always Θ(n²) (not adaptive).',
              'Fewest swaps among simple sorts (O(n) swaps) — useful when writes are expensive.',
              'Time: best/avg/worst **O(n²)**; space O(1); **not stable** (swaps jump over equals) — can be made stable.'
            ]],
            ['h', 'Insertion sort'],
            ['ul', [
              'Take next element and **insert it into the correct position** in the sorted left portion (shifting elements right).',
              'Best **O(n)** (already sorted — the adaptive workhorse), avg & worst **O(n²)**.',
              'In-place, **stable**, fast for small/nearly-sorted arrays (used inside quick sort).'
            ]],
            ['kp', 'Bubble = adjacent swaps; Selection = pick min; Insertion = shift & insert. All O(n²) worst; insertion best O(n) & stable.'],
            ['exam', 'Dec 2017/2018/2021: selection sort with passes + algorithm (10 marks); Jun 2022 MCQ: bubble iterations for {1,2,4,3} → passes until sorted.']
          ]
        },
        {
          id: 'c9u2t2', title: 'Shell sort, Merge sort, Quicksort & Heapsort',
          video: 'shell sort merge sort quick sort heap sort algorithms explained animation',
          body: [
            ['h', 'Shell sort'],
            ['ul', [
              'Generalisation of insertion sort using a **decreasing gap sequence** (n/2, n/4, …, 1): sort elements at gap distance apart, then reduce gap.',
              'Time depends on gap: typically **O(n^1.3) ~ O(n²)**; in-place; not stable; good for medium arrays.'
            ]],
            ['h', 'Merge sort (Divide & Conquer)'],
            ['ul', [
              'Split array in half → **recursively sort** both halves → **merge** the sorted halves.',
              'Time: **Θ(n log n) in all three cases** (split is always balanced); space **O(n)**; **stable**; guaranteed performance — great for linked lists & external sorting.'
            ]],
            ['code', 'void mergeSort(int a[], int l, int r) {\n    if (l >= r) return;\n    int m = (l + r) / 2;\n    mergeSort(a, l, m);\n    mergeSort(a, m+1, r);\n    merge(a, l, m, r);     // linear merge of two sorted halves\n}'],
            ['h', 'Quicksort (Divide & Conquer)'],
            ['ul', [
              'Pick a **pivot**, **partition** array so smaller elements are left and larger right, then recurse on both partitions.',
              'Best/average **Θ(n log n)** (balanced splits); **worst O(n²)** when pivot is always smallest/largest (already-sorted input with bad pivot) — fixed by random/median-of-three pivot.',
              'In-place (O(log n) stack), **not stable**, usually the fastest in practice (cache-friendly).',
              'Randomised quicksort: expected O(n log n) regardless of input.'
            ]],
            ['h', 'Heapsort'],
            ['ul', [
              'Build a **max-heap** from the array (O(n)), then repeatedly **extract the max** (swap root with last, sift-down, heapify) until sorted.',
              'Time: **O(n log n) worst**, in-place, **not stable**, less cache-friendly than quicksort but guarantees worst case.'
            ]],
            ['kp', 'Merge: stable, n log n always, O(n) space. Quick: avg n log n, worst n², in-place. Heap: worst n log n, in-place.'],
            ['exam', 'Dec 2018/2021: “sort using merge sort”, “compare merge vs quick”, “heap properties + max heap construction”.']
          ]
        },
        {
          id: 'c9u2t3', title: 'Complexity analysis of all sorting algorithms (best/average/worst)',
          video: 'sorting algorithm comparison complexity table best average worst case',
          body: [
            ['table', {
              head: ['Algorithm', 'Best', 'Average', 'Worst', 'Space', 'Stable?'],
              rows: [
                ['Bubble', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
                ['Selection', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No*'],
                ['Insertion', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
                ['Shell', 'O(n log n)', '~O(n^1.3)', 'O(n²)', 'O(1)', 'No'],
                ['Merge', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
                ['Quick', 'O(n log n)', 'O(n log n)', '**O(n²)**', 'O(log n)', 'No'],
                ['Heap', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No'],
                ['Count/Bucket/Radix', 'O(n+k)', 'O(n+k)', 'O(n+k)', 'O(n+k)', 'Yes']
              ]
            }],
            ['p', 'Worst case of quicksort arises when partitions are maximally unbalanced (sorted array + end pivots) → T(n) = T(n−1)+O(n) = O(n²). Merge/heap never degrade below n log n.'],
            ['kp', 'Only quicksort has quadratic worst case among n log n sorts; insertion sort is the best on nearly-sorted data.'],
            ['exam', 'Mar 2023 MCQ: “fastest sorting algorithm” (quick, typical); “insertion sort complexity = quadratic (worst)”; which has O(n log n) worst → selection? No — merge/heap.']
          ]
        },
        {
          id: 'c9u2t4', title: 'Linear time sorting: Count sort, Bucket sort, Radix sort',
          video: 'counting sort bucket sort radix sort linear time sorting example',
          body: [
            ['h', 'Counting sort'],
            ['ul', [
              'Count occurrences of each key in a `count[]` array, prefix-sum to get positions, place elements into output — **no comparisons**.',
              'Time & space **O(n + k)** (k = key range). Stable. Only for integers in a limited range.',
              'Example: sort 77,49,25,12,9,33,56,81 by counting digits/range.'
            ]],
            ['h', 'Bucket sort'],
            ['ul', [
              'Distribute elements into **k buckets** (e.g. [0,1) ranges), sort each bucket (insertion), concatenate.',
              'Average **O(n + k)** when input is uniformly distributed; worst O(n²) if all land in one bucket.',
              'Used for floating points, histograms.'
            ]],
            ['h', 'Radix sort'],
            ['ul', [
              'Sort by **digits** from least significant to most significant (LSD) using a stable subroutine (counting sort) per digit — or MSD version for strings.',
              'Time **O(d × (n + b))** where d = digits, b = base → effectively **O(n)** for fixed digit count.',
              'Stable; great for integers/phone numbers/strings of equal length.'
            ]],
            ['kp', 'Linear sorts exploit **key structure**, not comparisons — O(n) possible. Count = frequencies; Bucket = distribute; Radix = digit-by-digit.'],
            ['exam', 'Dec 2017: “sort using radix sort”; Jun 2022: “significance & limitations of linear sort” (6 marks).']
          ]
        },
        {
          id: 'c9u2t5', title: 'Internal vs external sorting; string sort & substring search intro',
          video: 'internal external sorting difference string sorting substring search',
          body: [
            ['ul', [
              '**Internal sort:** all data fits in **main memory** (insertion, merge, quick, heap…).',
              '**External sort:** data larger than memory — uses **disk + merge passes** (e.g. k-way merge of sorted runs; classic external merge sort); complexity depends on I/O passes.',
              '**String sort:** radix-based (MSD/LSD) or comparison-based with special string comparators; used for dictionary/lexicographic order.',
              '**Substring search (preview):** naive O(nm); KMP preprocessing pattern → O(n+m); **Rabin–Karp** uses rolling hash → expected O(n+m) (string matching algorithm — asked in Jun 2022 & Mar 2023 MCQs).'
            ]],
            ['kp', 'Internal = in RAM; external = disk-based merge passes. Rabin–Karp = hashing-based string matching.'],
            ['exam', 'Dec 2018/2021: internal vs external + merge vs quick (6 marks); Jun 2022 MCQ: Rabin–Karp = String Matching Algorithm.']
          ]
        }
      ],
      pyq: [
        { q: 'Explain merge sort algorithm with suitable example. Write its complexity.', marks: 8, year: 'Mar 2023 / Jun 2022', type: 'subjective',
          a: [
            '**Divide:** split array at middle. **Conquer:** recursively sort halves. **Merge:** scan both sorted halves, repeatedly take the smaller front element into the output until one is exhausted, then append the rest — O(n) merge.',
            'Example: `38 27 43 3 9 82 10` → split `38 27 43 | 3 9 82 10` → … → merged sorted output `3 9 10 27 38 43 82`.',
            '**Complexity:** T(n) = 2T(n/2) + Θ(n) → **Θ(n log n)** best/avg/worst; space O(n); **stable**. Advantage: guaranteed performance; disadvantage: extra memory & not in-place.'
          ] },
        { q: 'Write an algorithm to implement selection sort. Find its worst-case time complexity. (Jun 2022 & Mar 2023 style)', marks: 8, year: 'Mar 2023 / Jun 2022', type: 'program',
          a: [
            '```c\nfor (i = 0; i < n-1; i++) {\n    min = i;\n    for (j = i+1; j < n; j++)\n        if (a[j] < a[min]) min = j;\n    swap(a[i], a[min]);\n}\n```',
            'Inner loop runs (n−1)+(n−2)+…+1 = n(n−1)/2 comparisons → **worst case Θ(n²)** (also best/average — always n(n−1)/2 comparisons).'
          ] },
        { q: 'Sort the elements 77, 49, 25, 12, 9, 33, 56, 81 using (a) selection sort showing passes (b) merge sort (c) radix sort.', marks: 12, year: 'Dec 2017 / Dec 2019 / Dec 2021', type: 'program',
          a: [
            '**(a) Selection sort passes:** P1 min=9 → 9|49 25 12 77 33 56 81; P2 min=12 → 9 12|25 49 77 33 56 81; P3 min=25 → 9 12 25|49 77 33 56 81; P4 min=33 → 9 12 25 33|77 49 56 81; P5 min=49 → 9 12 25 33 49|77 56 81; P6 min=56 → … 49 56|77 81; P7 min=77 → **9 12 25 33 49 56 77 81**.',
            '**(b) Merge sort:** split until singles, merge pairwise: `77 49 | 25 12 | 9 33 | 56 81` → `49 77 | 12 25 | 9 33 | 56 81` → `12 25 49 77 | 9 33 56 81` → final **9 12 25 33 49 56 77 81**.',
            '**(c) Radix (LSD, base 10):** pass on units digit → bucket order → pass on tens digit (stable) → final sorted array same result.'
          ] },
        { q: 'Compare external sort and internal sort. Compare merge sort and quick sort with suitable example.', marks: 8, year: 'Dec 2019 / Dec 2021', type: 'subjective',
          a: [
            '**Internal vs external:** internal sorts data in RAM (fast, simple); external handles data larger than memory using disk runs + k-way merges (I/O bound). Examples: internal = insertion/heap; external = external merge sort, polyphase merge.',
            '**Merge vs quick:** merge — always Θ(n log n), stable, needs O(n) extra space; quick — average n log n but worst O(n²), in-place, unstable, usually faster constants. Example: sorted input + quick(end pivot) → worst case; merge unaffected by input order.'
          ] },
        { q: 'Which sorting technique would you prefer and in which situation? (Jun 2022 / Dec 2018)', marks: 4, year: 'Jun 2022 / Dec 2018', type: 'subjective',
          a: [
            '**Small/nearly-sorted data → insertion sort** (adaptive, simple, cache-friendly).',
            '**Need guaranteed n log n / stability / linked list → merge sort.**',
            '**General-purpose arrays → quicksort** (fast average, in-place).',
            '**Memory-constrained, need worst-case guarantee → heapsort.**',
            '**Integers with limited range, need O(n) → counting/radix sort.**'
          ] },
        { q: 'State the properties of the heap data structure. Construct a max heap with 12, 19, 13, 8, 16, 20, 6. Also build max-heap from 5,3,8,1,9,2,7.', marks: 8, year: 'Dec 2017 / Dec 2019', type: 'program',
          a: [
            '**Properties:** (i) a **complete binary tree**; (ii) **heap-order** — every parent ≥ children (max-heap) or ≤ (min-heap); root = max (min). Array: children of i at 2i+1, 2i+2.',
            'Build from 12,19,13,8,16,20,6 (array index 0..6): start heapify from last parent (index 2: 13→swap with 20 → …) bottom-up; **final max-heap array: 20 19 13 8 16 12 6** (root 20).',
            'From 5,3,8,1,9,2,7 → final array **9 5 8 1 3 2 7**. Build time O(n) (bottom-up heapify).'
          ] },
        { q: 'Write and explain recursive binary search algorithm. Is binary search useful for an unsorted array? Find its time complexity.', marks: 8, year: 'Mar 2023', type: 'program',
          a: [
            '```c\nint bsearch(int a[], int l, int r, int key){\n    if (l > r) return -1;\n    int m = (l + r) / 2;\n    if (a[m] == key) return m;\n    if (key < a[m]) return bsearch(a, l, m-1, key);\n    return bsearch(a, m+1, r, key);\n}\n```',
            '**No — binary search requires the array to be SORTED**; on unsorted data it gives wrong answers (it assumes all smaller keys are on the left).',
            'Complexity: each call halves the range → T(n) = T(n/2) + O(1) → **O(log n)** worst & average; best Ω(1); space O(log n) recursion stack (O(1) iterative).'
          ] },
        { q: 'Compare insertion sort and merge sort. Which is more efficient and why?', marks: 5, year: 'Jun 2022', type: 'subjective',
          a: ['Insertion sort: O(n²) worst but O(n) on sorted/small data, in-place, stable, tiny constants — best for n < ~30 or nearly-sorted. Merge sort: guaranteed Θ(n log n) for all inputs, stable, but O(n) extra space. **Merge is more efficient for large n** (n log n ≪ n² when n is big); insertion wins for small/nearly-sorted inputs (hence hybrid patterns like TimSort/Introsort).'] },
        { q: 'How many maximum swaps can be performed in selection sort / bubble sort for n elements?', marks: 4, year: 'Jun 2022 / Mar 2023 MCQs', type: 'short',
          a: ['**Selection sort:** at most **n−1** swaps (one per pass). **Bubble sort:** up to **n(n−1)/2** swaps in the worst case (every comparison swaps — reverse-sorted input).'] }
      ],
      extra: [
        { q: 'Write the quicksort partition algorithm (Lomuto) and analyse its worst case.', marks: 6, type: 'revision',
          a: ['Pivot = last element; maintain boundary `i`; scan j: if a[j] < pivot, swap into the ≤ region; finally place pivot between regions. Worst case: already-sorted input with end pivot → partitions (0, n−1) → T(n)=T(n−1)+Θ(n)=**O(n²)**; random pivot → expected O(n log n).'] },
        { q: 'Convert merge sort to sort a linked list — why is it better there?', marks: 5, type: 'revision',
          a: ['Merge on linked lists needs **no random access or extra array** — merge just relinks nodes → O(1) extra space (vs O(n) for arrays); still Θ(n log n). This is why merge sort is preferred for linked lists.'] },
        { q: 'Show heap sort trace on 12, 19, 13, 8, 16, 20, 6: first extraction.', marks: 4, type: 'revision',
          a: ['Max-heap = 20 19 13 8 16 12 6. Extract max: swap 20 ↔ 6 (last), heap-size--, sift 6 down: children 19 & 13 → swap with 19 → children 8 & 16 → swap with 16. Heap becomes **19 16 13 8 6 12** and sorted region starts with 20.'] },
        { q: 'Why is counting sort stable? When does it fail?', marks: 3, type: 'revision',
          a: ['It is stable because elements are placed into the output **from the end**, using prefix sums so equal keys keep their original order (iterate input backwards). It fails when keys have a **huge/unbounded range** (k ≫ n) — memory for count[] explodes; also only works for integer-like keys.'] },
        { q: 'Give the complexity of radix sort with d digits and base b.', marks: 3, type: 'revision',
          a: ['Each digit pass = counting sort O(n + b); d passes → **O(d(n + b))**. For fixed d and b (e.g. 32-bit ints in base 10/256) this is effectively **O(n)** — linear.'] },
        { q: 'What is the worst case of quicksort? How do you avoid it?', marks: 4, type: 'revision',
          a: ['Worst = **O(n²)** when every partition is maximally unbalanced (sorted/reverse input with first/last pivot, all-equal keys with naive partition). Avoid via: random pivot, median-of-three, three-way partitioning for duplicates, or fallback to heapsort (Introsort).'] }
      ]
    },
    /* ===== UNIT 3 ===== */
    {
      id: 'u3', no: 3, title: 'Searching, Search Trees, Balanced Trees & Hashing', hours: 18, module: 'B',
      topics: [
        {
          id: 'c9u3t1', title: 'Linear search & Binary search with complexity analysis',
          video: 'linear search binary search algorithm time complexity analysis',
          body: [
            ['h', 'Linear search (sequential)'],
            ['ul', [
              'Scan each element from start until found or end — works on **unsorted** data.',
              'Best **Ω(1)** (first element), worst & average **O(n)**; space O(1).',
              'Example: `arr = {45,77,89,90,94,99,100}`, key 99 → scans 6 elements.'
            ]],
            ['h', 'Binary search'],
            ['ul', [
              'Requires **sorted array**; compare key with **middle**: equal → found; smaller → search left half; larger → right half.',
              'Halves each step → **O(log n)** worst/avg, Ω(1) best; space O(1) iterative / O(log n) recursive.',
              'PYQ trace: arr = {45,77,89,90,94,99,100}, key = 99: mid1 = 90 (index 3) → go right; mid2 = **99** (index 5) → found — **first & second mid values: 90 and 99** (Jun 2022 MCQ answer).'
            ]],
            ['code', 'int binarySearch(int a[], int n, int key){\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;   // avoids overflow\n        if (a[mid] == key) return mid;\n        else if (key < a[mid]) hi = mid - 1;\n        else lo = mid + 1;\n    }\n    return -1;\n}'],
            ['kp', 'Linear = O(n), unsorted OK. Binary = O(log n), **sorted only**. Jun 2022 mid values MCQ: 90 then 99.'],
            ['exam', 'Dec 2017/2018/2021: binary search complexity O(log n) MCQ; recursive binary search algorithm (Mar 2023, 8 marks).']
          ]
        },
        {
          id: 'c9u3t2', title: 'Binary Search Trees: algorithms, insertion, deletion, search complexities',
          video: 'binary search tree insertion deletion search algorithm complexity',
          body: [
            ['p', 'A **BST** orders keys: left < root < right — turning comparisons into a binary decision tree of height h.'],
            ['ul', [
              '**Search:** walk down comparing — **O(h)**.',
              '**Insert:** search for the null slot where the key belongs, attach — O(h).',
              '**Delete:** (i) leaf → unlink; (ii) one child → bypass; (iii) two children → replace with **in-order successor** (min of right subtree) or predecessor, then delete it.',
              'h = O(log n) if balanced; **worst h = n−1** (sorted insertion → skewed tree) → O(n) degenerating to linear search.',
              'Space: n nodes + pointers; auxiliary search space O(h).'
            ]],
            ['kp', 'BST ops are O(h): balanced → O(log n), skewed → O(n). Delete-with-two-children uses in-order successor.'],
            ['exam', 'Dec 2019: “concept of BST”; “worst-case BST search O(n)” MCQ (Dec 2018); Mar 2023: build BST from sequence + height.']
          ]
        },
        {
          id: 'c9u3t3', title: 'Balanced search trees (AVL, RB, B-trees): height balancing & comparative study',
          video: 'balanced search tree AVL red black B tree height balancing advantage',
          body: [
            ['p', '**Height balancing:** a tree keeps the heights of left/right subtrees of every node nearly equal — so h stays O(log n) and all operations remain logarithmic even for adversarial insertion orders.'],
            ['ul', [
              '**AVL tree:** |BF| ≤ 1 for all nodes; rotations (LL, RR, LR, RL) on imbalance; strict → fast lookups (extra height info), more rotations on insert/delete.',
              '**Red-Black tree:** colours + 5 properties (root black, no red-red, equal black-height) — fewer rotations, slightly looser balance; used in C++ `std::map`, Java `TreeMap`.',
              '**B-tree:** multi-way (order m), all leaves at same level, optimised for **disk I/O** — few levels mean few disk reads; used in databases/file systems.',
              '**Comparative study:** AVL → tighter balance → faster searches (≈1.44 log n), slower updates. Red-black → faster updates, height ≤ 2·log(n+1). B-tree → minimises disk seeks (block-oriented), handles huge datasets.'
            ]],
            ['kp', 'Height balancing keeps h = O(log n) → search/insert/delete O(log n) for all inputs. AVL strict, RB update-friendly, B-tree disk-friendly.'],
            ['exam', 'Dec 2017/2019/2021: “advantages of AVL”, “purpose of height balancing”, construct AVL; Jun 2022: “advantages of height balancing” (2 marks).']
          ]
        },
        {
          id: 'c9u3t4', title: 'Hashing: hash tables, hash functions, collisions & resolving techniques',
          video: 'hashing hash table hash function collision resolution chaining open addressing',
          body: [
            ['p', 'Store key → index via **hash function** `h(k) = k mod m` for **O(1) average** search/insert/delete — beating tree O(log n).'],
            ['h', 'Hash functions'],
            ['ul', [
              'Desirable: deterministic, uniform distribution (minimise collisions), fast to compute.',
              'Common: division `k mod m` (m prime), multiplication `⌊m(kA mod 1)⌋` (Knuth), mid-square, folding.'
            ]],
            ['h', 'Collisions & resolution'],
            ['ul', [
              '**Collision:** two keys map to the same slot (unavoidable when keys > slots — pigeonhole).',
              '**Chaining:** each slot holds a linked list (or tree) of entries — simple, load factor α = n/m can exceed 1, search O(1+α).',
              '**Open addressing (all in table):**',
              '  – **Linear probing:** probe h, h+1, h+2… → **clustering** problem.',
              '  – **Quadratic probing:** h + i² → less clustering, may not cover all slots.',
              '  – **Double hashing:** second independent hash for step size → best probe distribution.',
              '**Deletion** in open addressing needs tombstones; **rehashing** when α gets high (e.g. > 0.75).'
            ]],
            ['kp', 'Hashing = O(1) average. Collision solutions: **chaining** vs **open addressing** (linear/quadratic/double hashing). Pigeonhole ⇒ collisions inevitable.'],
            ['exam', 'Dec 2017/2019/2021: “what is hashing + collision handling” (8–10 marks, very frequent); Jun 2022: collision MCQ; Mar 2023: hashing + chaining 8 marks.']
          ]
        },
        {
          id: 'c9u3t5', title: 'Symbol tables & search structure comparison',
          video: 'symbol table compiler hash table vs BST vs array comparison',
          body: [
            ['ul', [
              '**Symbol table:** a data structure used by compilers/interpreters to **store identifiers** (names, types, scope, location) and support fast `lookup/insert/delete` — implemented as hash table, BST, or balanced tree.',
              '**Comparison:** array — O(1) index but needs dense integer keys; linked list O(n); BST O(log n) avg / O(n) worst; balanced tree O(log n) guaranteed; **hash table O(1) average**, O(n) worst (bad hash), no ordering.',
              'Hash tables lack **sorted iteration** (use balanced trees when you need range queries / in-order traversal).'
            ]],
            ['kp', 'Symbol table = identifier registry for compilers; hash = fastest average, tree = ordered operations.'],
            ['exam', 'Syllabus explicitly lists “Symbol Tables” — short note; Mar 2023 MCQ: “hash table maps keys→values”.']
          ]
        }
      ],
      pyq: [
        { q: 'What is hashing? Describe the uses of hash table and hash function. Discuss chaining as a collision resolving technique.', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Hashing:** mapping keys to table indices with a hash function `h(key)` for O(1) average access.',
            '**Hash function:** should be deterministic, distribute keys uniformly, fast; examples: division (`k mod m`, m prime), mid-square, folding.',
            '**Hash table:** array-based structure storing key–value pairs at hashed indices — used in dictionaries, symbol tables, caches, deduplication.',
            '**Chaining:** each slot contains a linked list (bucket) of entries that hash there — collisions just append to the list. Search: compute h(k), scan that list. Simple, supports α > 1; cost grows with list length (O(1+α) average). Alternative: open addressing (linear/quadratic probing, double hashing).'
          ] },
        { q: 'What is a hash function? How is a hash table better than a direct access table (array)? What is collision? Explain techniques to resolve it. Which is best and why?', marks: 10, year: 'Dec 2019', type: 'subjective',
          a: [
            '**Hash function:** maps arbitrary keys to a small index range.',
            'Direct-access array needs keys to be **dense integers in [0, n−1]** — wasteful/impossible for strings/large/sparse keys; hash tables accept **any key type**, use memory proportional to stored entries, and still give O(1) average access.',
            '**Collision:** distinct keys with same hash index (unavoidable by pigeonhole).',
            'Techniques: **chaining** (lists per slot — simple, flexible, extra pointer memory) and **open addressing** (linear probing — simple but clusters; quadratic — less clustering; double hashing — best distribution).',
            '**Best:** chaining for simplicity & robustness (no clustering/tombstone issues, α can exceed 1); double hashing is the best *open-addressing* variant (uniform probing, good cache behaviour).'
          ] },
        { q: 'Write an algorithm for recursive binary search and calculate its average case time complexity.', marks: 8, year: 'Dec 2018 / Dec 2021', type: 'program',
          a: [
            '```c\nint rbs(int a[], int low, int high, int key){\n    if (low > high) return -1;\n    int mid = (low + high) / 2;\n    if (a[mid] == key) return mid;\n    if (key < a[mid]) return rbs(a, low, mid-1, key);\n    else return rbs(a, mid+1, high, key);\n}\n```',
            '**Average complexity:** each call halves the interval → T(n) = T(n/2) + c → solving (substitution/master theorem): **T(n) = O(log n)** (Θ(log n) — about log₂n comparisons on average over successful searches).'
          ] },
        { q: 'What is the significance and advantage of height balancing? Write a pseudo-code for insertion operation in a BST.', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Significance:** without balancing, BSTs degenerate to linked lists (O(n)) for sorted inputs. Height balancing keeps h = Θ(log n) → **all operations O(log n) guaranteed**.',
            'Advantages: predictable performance, faster worst-case searches, stable memory depth (important for caches/disk).',
            'BST insert pseudo-code:',
            '```pseudocode\nINSERT(T, key):\n  y = NIL; x = root\n  while x ≠ NIL: y = x; x = (key < x.key) ? x.left : x.right\n  z = new node(key); z.parent = y\n  if y = NIL: root = z\n  elif key < y.key: y.left = z else y.right = z\n  (for AVL: walk back up, rebalance rotations)\n```'
          ] },
        { q: 'Which of the following has search efficiency of O(1)? (a) Tree (b) Heap (c) Hash Table (d) Linked list — Mar 2023 MCQ.', marks: 1, year: 'Mar 2023', type: 'short',
          a: ['**(c) Hash Table** — average-case O(1) search via direct index computation. (Trees O(log n), heap O(n) search, linked list O(n)).'] },
        { q: 'What is a hash table? (options: maps values to keys / keys to values …) — Jan 2024 MCQ.', marks: 1, year: 'Jan 2024', type: 'short',
          a: ['A structure that **maps keys to values** — each key is hashed to a slot holding its value.'] },
        { q: 'If several elements compete for the same bucket in a hash table, what is it called?', marks: 1, year: 'Mar 2023', type: 'short',
          a: ['**Collision** — two or more distinct keys hashing to the same index/bucket.'] },
        { q: 'What is direct addressing? Differentiate direct addressing from hashing.', marks: 4, year: 'Jun 2022', type: 'short',
          a: ['**Direct addressing:** key itself is the index in a table of size |U| — O(1) but requires keys to be small dense integers and table of universe size (wasteful). **Hashing:** compresses arbitrary key space into a small table via h(k) — memory-efficient, O(1) average but possible collisions.'] },
        { q: 'Compare linear search and binary search (best/avg/worst) in a table.', marks: 4, type: 'revision',
          a: ['Linear: best Ω(1), avg Θ(n/2)=Θ(n), worst O(n); works unsorted. Binary: best Ω(1), avg & worst Θ(log n); needs sorted data. Binary is exponentially faster for large n (10⁶ → ~20 vs 10⁶ comparisons).'] },
        { q: 'What is the worst-case time complexity of searching in a BST? How do balanced trees fix it?', marks: 4, type: 'revision',
          a: ['Worst case **O(n)** when the tree is skewed (sorted insertions make a chain). Balanced trees (AVL/RB/B) enforce h = O(log n) via rotations/multi-way splits → worst-case search becomes O(log n).'] }
      ],
      extra: [
        { q: 'Insert 10, 20, 30, 15, 25, 5 into an empty BST and draw it. Give its inorder.', marks: 5, type: 'revision',
          a: ['10 root; 20 right of 10; 30 right of 20; 15 left of 20; 25 right of 15; 5 left of 10. Inorder (LNR) always sorted: **5 10 15 20 25 30** — verifying BST property.'] },
        { q: 'Delete key 20 from the above BST (two-children case).', marks: 5, type: 'revision',
          a: ['20 has two children (15, 30). Find in-order successor = minimum of right subtree = 30 (or predecessor 15). Replace 20\'s key with successor\'s, delete successor node. Result: root 10 → right 30 (with left 15 → right 25), 30\'s left child becomes 15 … draw the final tree.'] },
        { q: 'Design a hash function for strings (e.g. name → index) and resolve a collision with chaining.', marks: 6, type: 'revision',
          a: ['Polynomial rolling hash: `h = (Σ s[i] · pⁱ) mod m` (p=31, m prime) — distribute well. Table: array of buckets (linked lists). Insert: compute h, append to list. Search: compute h, scan list comparing keys. Load factor α = n/m; keep α small or rehash to larger table.'] },
        { q: 'What is clustering? How does linear probing suffer from it?', marks: 4, type: 'revision',
          a: ['**Clustering:** groups of occupied slots grow into long runs, so probes travel farther — primary clustering (long runs) makes every insert into a run even slower; quadratic probing reduces it (jumps by squares) and double hashing eliminates primary clustering (per-key step size).'] },
        { q: 'Explain tombstones in open addressing deletion.', marks: 3, type: 'revision',
          a: ['Deleted slots are marked **tombstone** (a special “deleted” flag) instead of empty, so probe chains for other keys in that slot are not broken; tombstones are treated as free for insertion but skipped during search; they accumulate → periodic rehashing cleans up.'] },
        { q: 'What is RB-tree? State its properties briefly.', marks: 4, type: 'revision',
          a: ['A self-balancing BST where each node is red or black with properties: root black; no red–red parent-child; every path root→leaf has the **same black count**; leaves black. Guarantees height ≤ 2 log₂(n+1) → O(log n) ops with fewer rotations than AVL on updates.'] },
        { q: 'What is the role of a symbol table in a compiler?', marks: 3, type: 'revision',
          a: ['Stores each identifier\'s attributes (name, type, scope, memory location/offset) and provides `insert`, `lookup`, `delete` — used during parsing/code generation to resolve variable references and generate addresses; typically implemented as a hash table for O(1) access.'] }
      ]
    },
    /* ===== UNIT 4 ===== */
    {
      id: 'u4', no: 4, title: 'Graphs — Spanning Trees, Topological Sort & Shortest Paths', hours: 20, module: 'C',
      topics: [
        {
          id: 'c9u4t1', title: 'Graph definitions: directed/undirected, paths, cycles, spanning trees, DAGs',
          video: 'graph theory definitions directed undirected path cycle spanning tree DAG',
          body: [
            ['ul', [
              '**Graph G = (V, E):** V = vertices, E = edges. **Directed** (ordered pairs, digraph) vs **undirected** (unordered).',
              '**Path:** sequence of vertices connected by edges (simple: no repeated vertices). **Cycle:** path returning to start. **Connected:** path between every pair (undirected).',
              '**Spanning tree (ST):** subgraph that is a **tree** covering **all vertices** — connected, acyclic, exactly **|V|−1 edges**. A connected graph with n vertices has multiple STs.',
              '**DAG (Directed Acyclic Graph):** directed graph with **no cycles** — models dependencies, build systems, course schedules.',
              '**Topological sorting:** linear ordering of a DAG\'s vertices so that for every edge u→v, **u comes before v** — exists only for DAGs (multiple valid orders).',
              'Complete graph Kₙ has n(n−1)/2 undirected edges; sum of degrees = 2|E|.'
            ]],
            ['kp', 'ST: n vertices, n−1 edges, no cycles. DAG = no directed cycles → topological order exists. Sum of degrees = 2|E|.'],
            ['exam', 'Jun 2022: “difference path & cycle”, “explain DAG with examples”, “sink”, “cut vertex”; Dec 2019: spanning tree example.']
          ]
        },
        {
          id: 'c9u4t2', title: 'Topological sorting (DFS & Kahn\'s algorithm)',
          video: 'topological sort algorithm DFS Kahn indegree example',
          body: [
            ['ul', [
              'Applies only to **DAGs** — e.g. course prerequisites, makefile ordering, task scheduling.',
              '**Kahn\'s (BFS) algorithm:** (1) compute in-degree of all vertices; (2) enqueue vertices with in-degree 0; (3) dequeue, append to order, decrement in-degrees of neighbours; enqueue any that reach 0; (4) repeat — if output count < |V| → cycle exists.',
              '**DFS method:** do DFS, push vertex to a stack **after** its recursive exploration finishes; popping the stack gives a valid topological order.',
              'Time: O(V+E) for both.'
            ]],
            ['code', '/* Kahn: indeg[v] counts incoming edges\nwhile queue not empty:\n   u = pop; order += u\n   for v in adj[u]: if(--indeg[v]==0) push v */'],
            ['kp', 'Topological sort = DFS post-order reversed, or BFS on in-degree-0 vertices; only for DAG; O(V+E).'],
            ['exam', 'Syllabus: “Topological Sorting” under Unit 4 — usually 4–6 mark algorithm + example.']
          ]
        },
        {
          id: 'c9u4t3', title: 'Minimum Spanning Tree: Prim\'s & Kruskal\'s algorithms with examples',
          video: 'minimum spanning tree prims kruskal algorithm example step by step',
          body: [
            ['p', 'An **MST** of a weighted connected graph = spanning tree with **minimum total edge weight**. Applications: network design (cables, pipes), clustering.'],
            ['h', 'Kruskal\'s (greedy on edges)'],
            ['ol', [
              'Sort all edges by weight ascending.',
              'Pick the lightest edge that **does not form a cycle** (use **union-find/disjoint set** to test).',
              'Stop after |V|−1 edges selected.'
            ]],
            ['p', 'Time: O(E log E) (sorting dominates). Best for **sparse** graphs.'],
            ['h', 'Prim\'s (greedy on vertices)'],
            ['ol', [
              'Start from any vertex; maintain a **priority queue (min-heap)** of edges crossing the cut.',
              'Repeatedly add the minimum-weight edge connecting a visited vertex to an unvisited one.',
              'Stop when all vertices included.'
            ]],
            ['p', 'Time: O(E log V) with heap (O(V²) with adjacency matrix). Best for **dense** graphs.'],
            ['code', '/* Kruskal on: edges sorted 1-2:2, 1-3:3, 2-4:4, 3-4:5, 4-5:6 …\n   take 1-2, then 1-3, skip 2-3 if cycle, take 2-4 … until V-1 edges */'],
            ['kp', 'Both greedy; MST has exactly **n−1 edges**. Kruskal = sort edges + union-find; Prim = grow tree with min-edge PQ.'],
            ['exam', 'Dec 2017/2018/2021: “find MST using Kruskal on given graph” (10 marks, diagram-based); Jun 2022 & Mar 2023 MCQs: “Prim\'s initialises with a vertex”.']
          ]
        },
        {
          id: 'c9u4t4', title: 'Shortest path algorithms: Dijkstra, Bellman–Ford, Floyd–Warshall',
          video: 'dijkstra bellman ford floyd warshall shortest path algorithms example',
          body: [
            ['h', 'Dijkstra — single source, non-negative weights'],
            ['ul', [
              'Greedy: maintain distances; repeatedly pick the **unvisited vertex with smallest tentative distance**, relax its edges.',
              'Works only for **non-negative** edge weights (fails with negative cycles/edges).',
              'Time: O(V²) simple, **O(E log V)** with min-heap (binary heap / priority queue).'
            ]],
            ['code', '/* dist[src]=0; others=∞\nrepeat V times:\n  u = unvisited vertex with min dist\n  mark visited\n  for each edge u->v: if dist[u]+w < dist[v]: dist[v]=dist[u]+w */'],
            ['h', 'Bellman–Ford — single source, allows negative edges'],
            ['ul', [
              'Relax **all edges V−1 times** (shortest path has ≤ V−1 edges); one extra pass detects **negative cycles** (→ error).',
              'Time: **O(V·E)** — slower than Dijkstra but handles negatives (e.g. arbitrage, debt graphs).'
            ]],
            ['h', 'Floyd–Warshall — all pairs shortest path'],
            ['ul', [
              'Dynamic programming: for each intermediate vertex k, try `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`.',
              'Triple loop over V → **O(V³)**; handles negative edges (not negative cycles); very simple code, good for dense small graphs.'
            ]],
            ['kp', 'Dijkstra: non-negative, O(E log V). Bellman–Ford: negatives OK, O(VE), detects negative cycles. Floyd–Warshall: all pairs, O(V³), DP.'],
            ['exam', 'Mar 2023: Dijkstra algorithm + example (8); Bellman–Ford with given graph (8); Jun 2022 MCQ: Dijkstra = single source shortest path; Floyd complexity O(V³) MCQ.']
          ]
        },
        {
          id: 'c9u4t5', title: 'String matching: naive, Rabin–Karp & KMP',
          video: 'rabin karp KMP string matching algorithm rolling hash',
          body: [
            ['ul', [
              '**Naive:** try pattern at every text position → **O(n·m)** worst.',
              '**Rabin–Karp:** hash the pattern and each text window; only compare when hashes match → **expected O(n+m)**; rolling hash updates in O(1); worst O(nm) (hash collisions). Great for multiple pattern search.',
              '**KMP (Knuth–Morris–Pratt):** precompute **failure/LPS table** of the pattern → never re-examine text characters after a mismatch → **O(n+m) guaranteed**.',
              'Rabin–Karp asked directly in Jun 2022 & Mar 2023 MCQs (“string matching algorithm”).'
            ]],
            ['kp', 'Naive O(nm); Rabin–Karp expected O(n+m) via hashing; KMP O(n+m) worst via LPS table.'],
            ['exam', 'Mar 2023: “Rabin–Karp algorithm for string matching + compare with KMP” (8 marks, group B).']
          ]
        }
      ],
      pyq: [
        { q: 'Write down Prim\'s algorithm for finding MST. Explain the steps using an example graph.', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            '```pseudocode\nPRIM(G, w, r):\n  for each u: key[u]=∞, parent[u]=NIL\n  key[r]=0; Q = all vertices (priority queue by key)\n  while Q not empty:\n    u = extract-min(Q)\n    for each v in adj[u]:\n      if v in Q and w(u,v) < key[v]:\n        parent[v]=u; key[v]=w(u,v)   // decrease-key\n```',
            '**Example:** start at A (key 0); cheapest edge A–B(2) → include B; from {A,B} cheapest crossing edge B–C(3) → include C; then C–D(4) … continue until all vertices; sum the chosen weights = MST cost. Edges chosen form a tree (no cycles because endpoints are on opposite sides of the cut).'
          ] },
        { q: 'Use Kruskal\'s algorithm to find the minimum spanning tree for the given graph.', marks: 6, year: 'Jun 2022 / Dec 2018', type: 'program',
          a: [
            '1. List & sort edges ascending by weight.',
            '2. Add edges one by one; skip any edge whose endpoints are already connected (cycle check with union-find).',
            '3. Stop at |V|−1 edges.',
            'Example (5 vertices): pick weights 1, 2, 3, 4 (skip the one closing a cycle), stop after 4 edges; total weight = sum. Show the union-find state table for full marks.'
          ] },
        { q: 'Write down Dijkstra\'s Shortest-Path Algorithm. Explain it with a suitable example.', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            '```pseudocode\nDIJKSTRA(G, w, s):\n  dist[s]=0; dist[v]=∞; S=∅; Q=V\n  while Q≠∅:\n    u = vertex in Q with min dist[u]\n    Q = Q − {u}; S = S ∪ {u}\n    for each v adjacent to u:\n      if dist[u]+w(u,v) < dist[v]:\n        dist[v] = dist[u]+w(u,v); parent[v]=u\n```',
            '**Example:** source A: dist = {A:0, B:∞…}. Extract A, relax → B:2, C:5. Extract B (2), relax → C:4 (via B), D:7. Extract C (4) → D:6 … final shortest distances: A:0 B:2 C:4 D:6 (illustrative). Greedy choice is safe because non-negative weights never improve later.'
          ] },
        { q: 'Write down Bellman–Ford\'s Shortest-Path algorithm and explain with the following graph.', marks: 8, year: 'Mar 2023', type: 'program',
          a: [
            '```pseudocode\nBELLMAN-FORD(G, w, s):\n  dist[s]=0; others=∞\n  repeat |V|−1 times:\n    for each edge (u,v): if dist[u]+w(u,v) < dist[v]: dist[v]=dist[u]+w(u,v)\n  for each edge: if dist[u]+w < dist[v] → negative cycle exists\n```',
            'Example: run table rows = iterations, columns = vertices showing distances relaxing; after k rounds distances equal optimal paths of ≤ k edges. Final extra pass detects negative cycle (report it). Time O(V·E).'
          ] },
        { q: 'Write down Floyd–Warshall all pairs shortest path algorithm. Compare the three shortest path algorithms.', marks: 8, type: 'subjective',
          a: [
            '```pseudocode\nfor k in 1..V: for i in 1..V: for j in 1..V:\n    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])\n```',
            'Comparison: **Dijkstra** — single source, non-negative only, O(E log V), greedy. **Bellman–Ford** — single source, negative edges OK, O(VE), detects negative cycles, DP-ish relaxation. **Floyd–Warshall** — all pairs, O(V³), DP, handles negative edges (no neg. cycles), simplest & good for dense small graphs.'
          ] },
        { q: 'Explain path, cycle and directed acyclic graph with proper examples.', marks: 6, year: 'Jun 2022', type: 'subjective',
          a: [
            '**Path:** A–B–C–D (sequence of distinct vertices joined by edges).',
            '**Cycle:** A–B–C–A (returns to start, no repeated intermediate vertices).',
            '**DAG:** e.g. A→B, A→C, B→D, C→D — directed with no way to return (dependency graph). Used for build order, prerequisites, topological sorting; scheduling tasks with dependencies.'
          ] },
        { q: 'Compare BFS and DFS (complexity, uses, data structure).', marks: 6, year: 'Dec 2019 / Jun 2022', type: 'subjective',
          a: [
            '**Data structure:** BFS uses **queue** (FIFO), DFS uses **stack/recursion** (LIFO).',
            '**Traversal:** BFS explores level-by-level (closer vertices first); DFS goes depth-first with backtracking.',
            '**Complexity:** both O(V+E) with adjacency list (O(V²) matrix).',
            '**Uses:** BFS — shortest path in unweighted graphs, bipartite check, crawling; DFS — cycle detection, topological sort, connected components, maze solving, articulation points.'
          ] },
        { q: 'What is the worst-case time complexity of Prim\'s algorithm with an adjacency matrix? Give complexity of Kruskal & Floyd–Warshall.', marks: 4, year: 'Jun 2022 / Mar 2023 MCQs', type: 'short',
          a: ['Prim with adjacency matrix (simple scan for min edge): **O(V²)** (MCQ answer b). Kruskal: **O(E log E)** (sorting). Floyd–Warshall: **O(V³)** (triple nested loop). Dijkstra with binary heap: O(E log V).'] },
        { q: 'What is a randomized QuickSort? (Jun 2022 MCQ) Which sorting algorithm is fastest?', marks: 2, year: 'Jun 2022', type: 'short',
          a: ['**Randomized quicksort:** chooses the pivot **randomly** (or a random element used as pivot) → expected O(n log n) independent of input order. “Fastest” in the MCQ options (merge/quick/insertion/shell) = **Quick sort** (best average constants).'] },
        { q: 'Which of the following is asymptotically smallest? (a) n (b) log n (c) n log n (d) 2ⁿ — Jun 2022 MCQ.', marks: 1, year: 'Jun 2022', type: 'short',
          a: ['**(b) log n** — grows slowest of the four (log n < n < n log n < 2ⁿ).'] }
      ],
      extra: [
        { q: 'Kruskal vs Prim — full comparison table.', marks: 6, type: 'revision',
          a: ['Kruskal: edge-centric, sort + union-find, O(E log E), best for sparse graphs, builds forest merging components. Prim: vertex-centric, grows one tree with min-edge PQ, O(E log V), best for dense graphs, needs connectivity (works on connected graphs). Both greedy → optimal MST.'] },
        { q: 'Run BFS on a small graph and give the traversal order; when is BFS better than Dijkstra?', marks: 5, type: 'revision',
          a: ['BFS order: visit source, then its neighbours level by level (queue). BFS gives **shortest paths in unweighted graphs** (each edge weight 1) in O(V+E) — simpler and faster than Dijkstra; Dijkstra needed only when weights vary (non-negative).'] },
        { q: 'Show topological order for DAG: A→C, B→C, C→D, B→E.', marks: 4, type: 'revision',
          a: ['In-degrees: A:0 B:0 C:2 D:1 E:1. Kahn: take A (or B) → remove A→C (C indeg 1) → take B → C indeg 0 → take C → D, E become 0 → order e.g. **A B C D E** (also B A C E D valid — multiple orders).'] },
        { q: 'Why can\'t Dijkstra handle negative edge weights? Give a case.', marks: 4, type: 'revision',
          a: ['Dijkstra **finalises** the nearest unvisited vertex each step assuming it cannot improve later — a later-discovered negative edge could shorten that "final" path (greedy choice invalid). Example: A→B (5), A→C (1), C→B (−10): Dijkstra locks B=5 first, missing the better 1−10=−9 path. Bellman–Ford handles this.'] },
        { q: 'Detect negative cycle using Bellman–Ford — how?', marks: 3, type: 'revision',
          a: ['After V−1 relaxation rounds, run one more pass over all edges — if any edge still relaxes (`dist[u]+w < dist[v]`), a **negative cycle** is reachable from the source (distances can decrease forever).'] },
        { q: 'What is the time complexity of naive string matching? How does KMP improve it?', marks: 4, type: 'revision',
          a: ['Naive tries all n−m+1 alignments with up to m comparisons → O((n−m+1)·m) ≈ **O(nm)** worst. KMP precomputes the LPS (longest proper prefix which is also suffix) table so that after a mismatch it shifts the pattern **without re-scanning text** → **O(n+m)** guaranteed.'] },
        { q: 'Union-Find (disjoint set) operations used by Kruskal — brief.', marks: 4, type: 'revision',
          a: ['Disjoint-set forest with **find** (which set an element belongs to, path compression) and **union** (merge two sets, union by rank). Kruskal: for edge (u,v), add only if `find(u) ≠ find(v)`, then union — cycle check in near-constant amortised time (α(n)).'] }
      ]
    }
  ]
};
