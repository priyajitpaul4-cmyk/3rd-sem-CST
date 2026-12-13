/* CST207 — Computer System Organization, Revised 2022 syllabus */
window.CST207 = {
  code: 'CST207',
  title: 'Computer System Organization',
  fullTitle: 'Computer System Organization',
  credits: 4, hours: 60, category: 'Program Core',
  aim: [
    'Develop the concept of how a computer works internally.'
  ],
  outcomes: [
    'Good understanding of the functioning of a computer system and its subcomponents.',
    'Understand computing requirements for a specific purpose and analyse performance bottlenecks.',
    'Acquire knowledge to write assembly language programs.'
  ],
  refs: [
    'Computer Organization — Hamacher, Vranesic, Zaky, McGraw-Hill',
    'Computer Organization and Architecture — William Stallings, Pearson',
    'Microprocessor Interfacing — Douglas V. Hall, TMH',
    'Microprocessors and Microcontrollers — Senthil Kumar, Saravanan, Jeevananthan, Oxford',
    'Computer System Architecture — M. Morris Mano, Pearson/PHI',
    'The x86 Microprocessors — Das, Pearson',
    'Computer Organization Design and Architecture — Shiva, SPD/CRC',
    'Advanced Microprocessors and Peripherals — A.K. Ray & K.M. Bhurchandi, TMH',
    'Computer Organization and Design (MIPS) — Patterson & Hennessy'
  ],
  units: [
    /* ===== UNIT 1 ===== */
    {
      id: 'u1', no: 1, title: 'Structure of Computers & Register Transfer Micro-operations', hours: 6, module: 'A',
      topics: [
        {
          id: 'c7u1t1', title: 'Functional units, Von-Neumann architecture, bus structure & operational concepts',
          video: 'Von Neumann architecture computer functional units bus structure explained animation',
          body: [
            ['h', 'Functional units of a digital computer'],
            ['ul', [
              '**Input unit** — accepts data/instructions (keyboard, mouse).',
              '**Memory unit** — stores data, instructions, intermediate results (RAM/ROM).',
              '**ALU (Arithmetic & Logic Unit)** — performs arithmetic (+ − × ÷) and logical (AND OR NOT) operations.',
              '**Control Unit (CU)** — the "nervous system": fetches instructions, decodes them, generates timing/control signals to coordinate all units.',
              '**Output unit** — presents results (monitor, printer).',
              'Processor = ALU + CU + Registers.'
            ]],
            ['h', 'Von Neumann architecture'],
            ['ul', [
              'Proposed by **John von Neumann (1945)** — stored-program concept: **programs and data share the same memory**.',
              'Components: CPU (CU, ALU, registers), memory, input/output; connected by buses.',
              '**Instruction cycle:** *Fetch* (PC→MAR→memory→MDR→IR) → *Decode* → *Execute* → repeat.',
              'Program Counter (PC) holds address of next instruction; IR holds the current instruction.'
            ]],
            ['h', 'Bus structures'],
            ['ul', [
              '**Address bus** — carries memory/IO address from CPU to memory; **unidirectional**, width = address space (32-bit → 4 GB).',
              '**Data bus** — carries actual data both ways; **bidirectional**; width = word size.',
              '**Control bus** — carries read/write, interrupt, clock, reset signals; mixed direction.',
              '**System bus** = address + data + control buses together.'
            ]],
            ['kp', 'Address bus **unidirectional**, data bus **bidirectional**. Von Neumann = stored program, shared memory. PC→next instruction, IR=current instruction.'],
            ['exam', 'Jan 2024: Von Neumann based on SISD (Flynn MCQ); Jun 2022: draw Von Neumann with components; address bus unidirectional MCQ.']
          ]
        },
        {
          id: 'c7u1t2', title: 'Data representation: fixed point, floating point & error detecting codes',
          video: 'floating point representation IEEE 754 sign magnitude 2 complement error detecting codes',
          body: [
            ['h', 'Fixed point representation'],
            ['ul', [
              '**Sign-magnitude:** MSB = sign (0 +, 1 −), rest = magnitude. Range for n bits: −(2ⁿ⁻¹−1) to +(2ⁿ⁻¹−1). Two representations of zero.',
              '**1\'s complement:** invert all bits of positive form for negative. Two zeros (+0, −0).',
              '**2\'s complement:** 1\'s complement + 1. **Single zero**, hardware addition/subtraction unified, most common. Range: −2ⁿ⁻¹ to +2ⁿ⁻¹−1 (8-bit: −128 to +127 — PYQ MCQ).'
            ]],
            ['h', 'Floating point representation'],
            ['p', '`value = (−1)^S × M × B^E` — **sign**, **mantissa (significand)**, **exponent** with bias.'],
            ['ul', [
              '**IEEE-754 single precision:** 1 sign + 8 exponent (bias **127**) + 23 mantissa = 32 bits; normalised mantissa has implied leading 1.',
              '**Double precision:** 1 + 11 (bias 1023) + 52 = 64 bits (PYQ: IEEE double precision format = 64 bits).',
              '**Biased exponent:** stored excess-127 so exponents compare as unsigned integers (simplifies hardware comparison).',
              'Special patterns: all-zeros exponent + zero mantissa = ±0; all-ones exponent + nonzero mantissa = **NaN/Infinity** (PYQ: `01110000` style MCQs check exponent patterns).'
            ]],
            ['h', 'Error detecting codes'],
            ['ul', [
              '**Parity:** add a bit to make number of 1s even (even parity) or odd — detects **single-bit** errors. Parity bit generated with **XOR** (PYQ MCQ).',
              '**Hamming code:** SEC-DED (single error correct, double error detect) using parity bits at positions 1,2,4,8….',
              '**Checksum / CRC** for block data (networks, disks).'
            ]],
            ['kp', '8-bit 2\'s complement range: **−128 to +127**. IEEE single = 32 bits, bias 127; double = 64 bits, bias 1023. Parity uses XOR.'],
            ['exam', 'Dec 2017/2019/2021: “largest floating point by 8 bit”, “bias = 2ⁿ⁻¹−1”, “represent 0.1 in floating point (8 bit)”, “01110000 represents …”.']
          ]
        },
        {
          id: 'c7u1t3', title: 'Register transfer & micro-operations (arithmetic, logic, shift) and ALSU',
          video: 'register transfer microoperations arithmetic logic shift micro-operations tutorial',
          body: [
            ['ul', [
              '**Register transfer language:** describes data movement between registers using symbolic notation — `R1 ← R2` (transfer content of R2 into R1), `R1 ← R1 + R2` (add and store).',
              '**Memory transfer:** read/write between memory and registers via MAR/MDR.',
              '**Arithmetic micro-ops:** add, sub, increment, decrement, negate (`R3 ← R1 + R2`, `R ← R + 1`).',
              '**Logic micro-ops:** AND, OR, XOR, NOT, clear, complement — operate **bitwise** on register contents.',
              '**Shift micro-ops:** logical shift left/right (`R ← shl R`), arithmetic shift (preserves sign), circular/rotate shift.',
              '**ALU (Arithmetic Logic Unit):** a combinational circuit that performs arithmetic & logical micro-operations; combined with shifters → **ALSU** used inside CPU datapaths. Control unit selects the operation via function select lines.'
            ]],
            ['code', '/* register transfer examples */\nPC <- PC + 1        ; increment instruction counter\nR3 <- R1 AND R2     ; logic micro-op\nR4 <- R4 >> 1       ; arithmetic shift right\nMAR <- R2 ; MDR <- M[MAR]   ; memory read'],
            ['kp', 'Micro-ops = **arithmetic + logic + shift** on registers; notation `R1 ← R2`; ALU performs them under CU control.'],
            ['exam', 'Jun 2022: “what is micro operation? component of system” (Group C); “R1 ← R2 shown as micro operation” MCQ.']
          ]
        }
      ],
      pyq: [
        { q: 'Draw a block diagram of CPU and explain the function of each part. What are the functions of address bus, data bus and control bus?', marks: 10, year: 'Dec 2017', type: 'subjective',
          a: [
            'CPU parts: **Control Unit** (fetches/decodes instructions, generates control signals), **ALU** (arithmetic & logical operations), **Registers** (temporary storage: PC, IR, MAR, MDR, ACC, general registers), **internal buses** connecting them.',
            '**Address bus:** carries the memory/IO device address CPU wants to access — unidirectional, width determines addressable memory (32-bit → 4 GB).',
            '**Data bus:** carries data/operands/instructions between CPU, memory and IO — bidirectional, width = word size.',
            '**Control bus:** carries timing & coordination signals — read/write, interrupt, clock, reset, acknowledge — determines who controls the bus.'
          ] },
        { q: 'What is an instruction format? Write a two-address instruction code to execute X = (A+B)*(C+D). What is an accumulator?', marks: 10, year: 'Dec 2017', type: 'subjective',
          a: [
            '**Instruction format** = the organization of an instruction into **opcode** (operation to perform) + **address/specifier fields** (operands). Common formats: zero-address (stack ops), one-address (accumulator), two-address, three-address.',
            '**Accumulator** = a special CPU register that implicitly holds one operand and the result of ALU operations.',
            'Two-address code for `X = (A+B)*(C+D)` (ACC implicit):',
            '```nasm\nMOV  A, ACC     ; ACC <- A\nADD  B, ACC     ; ACC <- A+B\nMOV  X1, ACC    ; store temp (A+B)\nMOV  C, ACC\nADD  D, ACC     ; ACC <- C+D\nMUL  X1, ACC    ; ACC <- (A+B)*(C+D)\nMOV  X, ACC\n```'
          ] },
        { q: 'What is a biased exponent? Represent 0.1 in floating point representation using 8 bits. What are direct & indirect addresses?', marks: 10, year: 'Dec 2017', type: 'subjective',
          a: [
            '**Biased (excess-N) exponent:** stored exponent = actual + bias, so the stored value is always non-negative and can be compared as unsigned. Bias for n-bit exponent = 2ⁿ⁻¹−1.',
            'Represent 0.1 (8-bit float style: 1 sign + 4 exponent + 3 mantissa — exam variants differ): 0.1₁₀ = 0.0001100…₂ = 1.100…₂ × 2⁻⁴. Sign=0, exponent = 4 + bias(7) = 11₂ = 1011₂, mantissa ≈ 100. Pattern: `0 1011 100` (values depend on bit split given in the question).',
            '**Direct address:** the instruction itself contains the **effective address** of the operand (e.g. `ADD 500` → operand at memory 500).',
            '**Indirect address (`@`/pointer):** the instruction contains the address of a *location that holds the effective address* — one extra memory access; allows easy re-pointing of data.'
          ] },
        { q: 'Draw and explain the flowchart for Booth\'s algorithm. Show the steps of multiplication using Booth\'s algorithm of −6 × 7.', marks: 10, year: 'Dec 2017', type: 'program',
          a: [
            '**Booth\'s algorithm:** handles signed multiplication using **recoding** of the multiplier: inspect consecutive bits (Q₀, Q₋₁): `01 → +M (subtract)`… rules: 00/11 → shift only; 01 → A = A + M; 10 → A = A − M; then arithmetic shift right (A, Q, Q₋₁). Repeat for n bits.',
            'Flowchart: start → load M (multiplicand), −M, Q (multiplier), A=0, Q₋₁=0, count=n → test Q₀Q₋₁ → add/sub per rule → arithmetic shift right → count−1 → loop or finish.',
            '**−6 × 7:** −6 in 4-bit 2\'s = 1010, 7 = 0111. Steps: A=0000, Q=0111, Q₋₁=0. Iterate: (Q₀Q₋₁=10 → A=A−M i.e. +6 → …) with shifts each cycle; after 4 cycles product = (−6)(7) = **−42** = 11010110 in 8-bit 2\'s complement.'
          ] },
        { q: 'Write the algorithm of the Restoring Division process. Show the restoring division steps of 12 ÷ 3.', marks: 10, year: 'Dec 2017', type: 'program',
          a: [
            '**Algorithm:** (1) initialise A=0, Q=dividend, M=divisor, count=n. (2) Shift (A,Q) left 1 bit. (3) A ← A − M. (4) If A < 0: restore A ← A + M, set Q₀=0; else Q₀=1. (5) count−1; repeat n times. Quotient = Q, remainder = A.',
            '**12 ÷ 3** (4-bit): M = 0011, Q = 1100.',
            'Iter1: shift → A=0001,Q=100_ ; A−M = 0001−0011 <0 → restore, Q₀=0 → Q=1000… (follow the classic table) … final: **Quotient = 0100 (4), Remainder = 0000 (0)** — because 12 = 3×4 exactly.'
          ] },
        { q: 'What is a super computer? How does a computer differ from a calculator?', marks: 5, year: 'Dec 2017', type: 'subjective',
          a: [
            '**Supercomputer:** the fastest class of computer with thousands of processors performing parallel processing — used for weather forecasting, nuclear simulation, scientific research (e.g. Fugaku). Measured in FLOPS.',
            'Computer vs calculator: a calculator only performs arithmetic on given numbers; a **computer stores programs**, performs logical/conditional operations, handles I/O, automates multi-step tasks and is programmable & general-purpose.'
          ] },
        { q: 'Draw the Von Neumann basic structure and mark all its components.', marks: 4, year: 'Dec 2018 / Mar 2023 / Jan 2024', type: 'subjective',
          a: ['Draw: **Memory** (stores program+data) in the middle; **Input** unit feeding it; **Output** unit taking results; **CPU** containing **Control Unit** and **ALU (with registers/accumulator)**; **buses** (address, data, control) connecting CPU ↔ memory ↔ I/O. Label the shared memory as the key stored-program feature.'] },
        { q: 'Write two address instruction code to execute X = (A+B)*(C+D).', marks: 7, year: 'Dec 2018', type: 'program',
          a: ['Using two-address `OP dest, src` style (dest ← dest OP src):', '```nasm\nMOV AX, A      ; AX = A\nADD AX, B      ; AX = A+B\nMOV BX, AX     ; save (A+B)\nMOV AX, C\nADD AX, D      ; AX = C+D\nMUL BX         ; DX:AX = (A+B)*(C+D)\nMOV X, AX      ; store result\n```', 'Discuss opcode vs operand fields of each instruction.'] },
        { q: 'What do you understand by Instruction Format? What is an accumulator?', marks: 5, year: 'Dec 2019', type: 'subjective',
          a: ['**Instruction format:** the layout of an instruction — opcode field + address/operand fields (+ mode bits). Zero-address (stack), one-address (accumulator `ADD X` means ACC ← ACC + M[X]), two-address, three-address formats differ in how operands are specified.', '**Accumulator** is a dedicated ALU register holding intermediate results; one-address instructions implicitly use it — reduces instruction length but adds implicit dependencies.'] },
        { q: 'Explain different addressing modes with suitable examples: register, indirect, indexed, base, immediate.', marks: 8, year: 'Dec 2019 / Mar 2021', type: 'subjective',
          a: [
            '**Register:** operand is inside a CPU register — `ADD R1, R2` (fastest, no memory access).',
            '**Immediate:** operand value is part of the instruction itself — `MOV R1, #5` / `ADD R1, #5` (PYQ: `ADD #5,R1`).',
            '**Direct (absolute):** instruction holds the memory address — `MOV R1, [500]`.',
            '**Indirect:** instruction holds a pointer to the address — `MOV R1, [[500]]` (extra memory fetch → effective address).',
            '**Indexed:** effective address = base address + index register — `MOV R1, A[R2]` (great for arrays).',
            '**Base:** effective address = base register + offset — `MOV R1, [BX+5]` (relocatable code, segments).',
            '**Implied:** operand implied (accumulator) — `CLC` clears carry.'
          ] },
        { q: 'What is write-through policy? What is TLB?', marks: 4, year: 'Dec 2019', type: 'short',
          a: ['**Write-through:** every write to cache is **immediately written to main memory** as well — keeps cache & memory consistent (simpler, but more memory traffic). (Write-back defers until eviction.)', '**TLB (Translation Lookaside Buffer):** a small, fast cache of **page-table entries** that maps virtual→physical addresses; avoids a full page-table lookup on every memory access (one extra memory access otherwise).'] },
        { q: 'What is the function of an IO processor? Write full forms of RISC and CISC.', marks: 4, year: 'Dec 2017 / Dec 2021', type: 'short',
          a: ['**IO processor (DMA/channel):** handles input/output transfers **independently of CPU** — data moves between IO devices and memory in blocks, freeing CPU for computation; manages device controllers, buffering, error handling.', '**RISC** = Reduced Instruction Set Computer; **CISC** = Complex Instruction Set Computer.'] }
      ],
      extra: [
        { q: 'Explain Flynn\'s classification of computers.', marks: 5, year: 'Dec 2017 / Dec 2019 / Mar 2023', type: 'revision',
          a: ['Based on **instruction stream × data stream**: (i) **SISD** — single instruction, single data (sequential computers; Von Neumann). (ii) **SIMD** — one instruction applied to many data (vector/array processors, GPU cores). (iii) **MISD** — many instructions on one data (rare, fault-tolerant pipelines). (iv) **MIMD** — many instructions on many data (multiprocessors, distributed systems).'] },
        { q: 'Differentiate between hardwired control and micro-programmed control. What is horizontal microprogramming?', marks: 6, year: 'Dec 2017 / Dec 2019 / Mar 2021', type: 'revision',
          a: ['**Hardwired:** control signals generated by combinational logic circuits (gates, flip-flops) — very fast, but **difficult to modify/extend**; used in RISC. **Micro-programmed:** CU is a small program (microcode) of **microinstructions** stored in **control memory** — flexible, easier to implement complex instructions, slightly slower; used in CISC.', '**Horizontal microprogramming:** each microinstruction is **wide** with individual bits controlling each control signal directly — maximum parallelism, no decoding needed; long control words.'] },
        { q: 'Explain different types of mapping techniques in cache memory. How does hit ratio depend on mapping?', marks: 6, year: 'Dec 2019 / Mar 2021 / Mar 2023', type: 'revision',
          a: ['**(i) Direct mapping:** each memory block maps to exactly one cache line (`line = block % num_lines`) — simple/cheap, but **conflict misses** (thrashing) lower hit ratio. **(ii) Fully associative:** any block in any line — highest hit ratio, most comparators/cost. **(iii) Set-associative (k-way):** a block maps to one *set* of k lines — balance of cost & performance; hit ratio: fully associative ≥ set-associative(k) ≥ direct.'] },
        { q: 'What are pipeline hazards? Differentiate types and give solutions.', marks: 6, year: 'Mar 2021 / Mar 2023', type: 'revision',
          a: ['**Hazards** prevent the next instruction from executing in its clock cycle. (i) **Data hazard:** operand not ready (RAW dependency) → solution: forwarding/bypassing, stalling, instruction scheduling. (ii) **Control hazard:** branch outcome unknown → solution: branch prediction, delayed branching, early branch resolution. (iii) **Structural hazard:** two instructions need same resource → solution: resource duplication (separate instruction/data caches).'] },
        { q: 'Describe DMA mode of data transfer with suitable diagram.', marks: 8, year: 'Dec 2019 / Mar 2021', type: 'revision',
          a: ['**DMA** lets I/O devices transfer blocks **directly to/from memory** without CPU per-byte involvement. Flow: CPU initialises DMA (address, count, direction) → DMA controller takes over bus (**cycle stealing** or burst mode) → data flows device↔memory → **interrupt** on completion. Diagram: CPU, DMA controller, memory connected by system bus with bus-arbitration lines. Modes: burst, cycle-stealing, demand mode.'] },
        { q: 'Differentiate programmed I/O and interrupt-driven I/O.', marks: 4, year: 'Mar 2021', type: 'revision',
          a: ['**Programmed I/O:** CPU *polls* the device status repeatedly — wastes CPU cycles while waiting. **Interrupt-driven I/O:** CPU does other work; device raises an **interrupt** when ready, CPU then services it — efficient, needs ISR and interrupt controller (priority, masking).'] },
        { q: 'What is memory interleaving? Why is it used?', marks: 4, year: 'Dec 2019 (short note)', type: 'revision',
          a: ['Memory is split into modules that can be accessed **in parallel/overlapped** (e.g. low-order interleaving by address bits) so consecutive addresses hit different modules — the CPU can fetch while previous access completes → higher bandwidth and reduced access time.'] },
        { q: 'What is loop buffer? Write a short note.', marks: 4, year: 'Dec 2019 / Mar 2021', type: 'revision',
          a: ['A **loop buffer** is a small high-speed memory inside the CPU that holds a recently executed loop\'s instructions — subsequent iterations fetch from the buffer instead of cache/main memory, reducing access time for tight loops (used in some RISC/control units).'] }
      ]
    },
    /* ===== UNIT 2 ===== */
    {
      id: 'u2', no: 2, title: 'Micro-programmed Control, Computer Arithmetic & Pipelining', hours: 20, module: 'A',
      topics: [
        {
          id: 'c7u2t1', title: 'Micro-programmed control: control memory, address sequencing & CU design',
          video: 'microprogrammed control unit control memory address sequencing design animation',
          body: [
            ['p', 'In **micro-programmed control**, each machine instruction is implemented by a **micro-program** — a sequence of **microinstructions** stored in a special **control memory (CM)** (usually ROM).'],
            ['ul', [
              '**Control memory:** fast ROM holding microinstructions; each microinstruction generates one set of control signals (ALU op, register loads, bus enables) for one clock cycle.',
              '**Address sequencing** — how the next microinstruction address is obtained: (i) increment (sequencing within a routine), (ii) branch/jump on instruction opcode or status flags (dispatch to routine), (iii) conditional branching on machine status (e.g. zero flag).',
              '**Design of control unit:** map each machine instruction → micro-routine in CM; the **instruction register opcode** selects the starting address (via mapping ROM/dispatch logic); micro-sequencer generates addresses; control word fields drive datapath.',
              'Microinstruction formats: **vertical** (decoded, short, one/few micro-ops) vs **horizontal** (long, direct control-signal bits, parallel micro-ops).',
              'Advantages: easier design/modification of complex instructions; drawback: slower than hardwired (extra CM access).'
            ]],
            ['code', '/* microinstruction fields example (horizontal) */\n[ ALU_OP | SRC | DEST | MEM | BR | NEXT_ADDR ]\nADD R1,R2 -> micro1: select R2,R1; alu=ADD; load R1'],
            ['kp', 'Control memory stores **microinstructions**; address sequencing = increment / opcode dispatch / conditional branch; horizontal = wide & direct, vertical = decoded.'],
            ['exam', 'Dec 2017/2019/2021: “control memory functions, address sequencing, design of CU”; “horizontal vs vertical microprogramming” (Mar 2021).']
          ]
        },
        {
          id: 'c7u2t2', title: 'Computer arithmetic: addition/subtraction, multiplication & division algorithms, floating point',
          video: 'computer arithmetic multiplication algorithm restoring division floating point operations',
          body: [
            ['h', 'Addition & subtraction'],
            ['ul', [
              'Binary adder: full adder chains sum & carry.',
              '**Subtraction A − B = A + (2\'s complement of B)** — one adder handles both (set carry-in = 1 for subtract).',
              'Signed overflow detection: carry into MSB ≠ carry out of MSB.'
            ]],
            ['h', 'Multiplication algorithms'],
            ['ul', [
              '**Restoring / non-restoring:** shift-and-add style for unsigned (restoring adds back when partial remainder negative).',
              '**Booth\'s algorithm:** recodes multiplier runs of 1s → fewer additions; handles **signed** numbers uniformly; multiplicand width = n+1 bits for n-bit multiplier (PYQ MCQ!).',
              'Hardware: shift registers A (partial remainder), Q (multiplier), counter.'
            ]],
            ['h', 'Division algorithms'],
            ['ul', [
              '**Restoring division:** shift, subtract; if negative restore & Q₀=0 else Q₀=1.',
              '**Non-restoring:** avoids restore by alternating add/sub — faster.',
              'Quotient in Q, remainder in A.'
            ]],
            ['h', 'Floating point operations'],
            ['ul', [
              'Add: align exponents (shift smaller mantissa right by exponent difference), add mantissas, normalise, handle overflow/underflow.',
              'Multiply: add exponents (minus bias), multiply mantissas, normalise.',
              'IEEE-754 special values: ±0, ±∞, NaN.'
            ]],
            ['kp', 'Booth: multiplier n bits → multiplicand **n+1** bits (PYQ). Subtraction = add 2\'s complement. Restoring division restores when partial remainder < 0.'],
            ['exam', 'Dec 2017/2018/2019/2021: Booth flowchart + numerical (−6×7, 7×−5, 1011×10011); restoring division 12/3, 11010÷110.']
          ]
        },
        {
          id: 'c7u2t3', title: 'Pipelining: arithmetic pipeline, instruction pipeline, RISC pipeline, speedup & hazards',
          video: 'instruction pipeline arithmetic pipeline RISC pipeline hazards speedup animation',
          body: [
            ['p', '**Pipelining** overlaps the execution of multiple instructions by splitting execution into **stages (segments)** — like an assembly line. Each stage completes in one clock cycle.'],
            ['ul', [
              '**Instruction pipeline stages:** Fetch → Decode → Execute → Memory → Write-back (classic 5-stage).',
              '**Arithmetic pipeline:** stages for fetch operands → align → add/multiply → normalize — used in vector/scientific processors (e.g. floating-point add pipeline).',
              '**RISC pipeline:** RISC\'s simple, fixed-length instructions and load/store architecture make pipelining easy — typically 3–5 uniform stages; one instruction per cycle (PYQ MCQ characteristic).',
              '**Speedup:** ideal = number of segments k (for n instructions: T = (k + n − 1) cycles); theoretical maximum depends on **number of segments** (PYQ MCQ) but never achieved due to hazards & branch delays.',
              '**Hazards:** data, control, structural (covered with solutions in Unit-1 revision).'
            ]],
            ['h', 'Space–time diagram'],
            ['p', 'A diagonal diagram showing each instruction entering successive stages over clock cycles — the classic way to visualise overlap and spot stalls.'],
            ['kp', 'Pipeline speedup ≤ #segments; with n instructions & k stages, time = (k+n−1) cycles. RISC is best suited for pipelining (simple instructions).'],
            ['exam', 'Dec 2017/2019/2021: “instruction pipeline with flowchart”, “RISC more suitable for pipeline — explain”, “speedup ratio reasons”.']
          ]
        },
        {
          id: 'c7u2t4', title: 'Vector processing & array processors',
          video: 'vector processing array processor SIMD difference explained',
          body: [
            ['ul', [
              '**Vector processing:** operations applied to **arrays (vectors) of data** with a single instruction — SIMD style; vector registers & vector instructions (`VADD V1, V2, V3`) exploit data-level parallelism (weather, graphics).',
              '**Array processors:** a processor with a **linear array of functional units** operating on data arrays — two kinds: (i) **pipeline array processor** (ILLIAC IV style — SIMD PE array), (ii) **attached array processor** (attached to a host for numeric tasks).',
              'Both exploit **parallelism on many data elements** — reduce instruction overhead per data item.',
              'Related: Flynn **SIMD** class; GPU = massive array processor.'
            ]],
            ['kp', 'Vector = many data one instruction (SIMD); array processor = array of PEs processing data arrays in parallel.'],
            ['exam', 'Dec 2017/2019/2021 short notes: “Vector Processing”, “Array processor”, “Space time diagram”, “Generations of computer”.']
          ]
        }
      ],
      pyq: [
        { q: 'Differentiate between hardwired control and micro-programmed control. Explain the organization of control memory in micro-programmed control with diagram.', marks: 10, year: 'Dec 2019', type: 'subjective',
          a: [
            '1. **Hardwired:** control signals from combinational logic — fast, hard to modify. **Micro-programmed:** signals from microinstructions in control memory — flexible, easier design.',
            '2. Hardwired suited for RISC/few instructions; micro-programmed suited for CISC/complex instruction sets.',
            '3. Micro-programmed needs extra CM access time (slower); hardwired is direct (faster).',
            'Control memory organization: **Control Address Register (CAR)** → address of microinstruction → **Control Memory (ROM)** → **Control Data Register (CDR)** holds the microinstruction → its fields (ALU op, reg-select, mem control, branch) drive the datapath; a **micro-sequencer** computes next address (increment / branch on opcode / conditional).'
          ] },
        { q: 'Describe Booth\'s algorithm with suitable architectural diagram. Show multiplication steps of 7 × (−5).', marks: 10, year: 'Dec 2019 / Mar 2021', type: 'program',
          a: [
            'Architecture: registers **A** (n+1 bits, initial 0), **Q** (multiplier n bits), **Q₋₁**, **M** (multiplicand n+1 bits), counter n.',
            'Loop: inspect Q₀Q₋₁ → 01: A=A+M; 10: A=A−M; 00/11: no add → **arithmetic shift right** (A,Q,Q₋₁) → count--.',
            '**7 × (−5):** 7 = 00111, −5 = 11011 (5-bit 2\'s), M = 111011, −M = 000101.',
            'A=00000, Q=00111, Q₋₁=0: cycle1 Q₀Q₋₁=11 → shift; … (apply rules) … after 5 cycles product = **−35** = 111000101 (10-bit 2\'s complement). Show the standard 5-column table (A, Q, Q₋₁, M, action) for full marks.'
          ] },
        { q: 'Write down the flowchart of both restoring and non-restoring division of integer numbers. Write features of RISC architecture.', marks: 10, year: 'Dec 2019', type: 'subjective',
          a: [
            '**Restoring division flowchart:** init A=0, count=n → shift left (A,Q) → A←A−M → if A<0: A←A+M, Q₀=0 else Q₀=1 → count-- → loop; else finish.',
            '**Non-restoring:** after shift, if A≥0: A←A−M else A←A+M; set Q₀ accordingly; next iteration uses the *sign* of A to choose add or sub (no restore) → final correction step if A<0.',
            '**RISC features:** small/fixed instruction set; **one instruction per cycle**; large register file; load/store architecture (only load/store touch memory); simple addressing modes; pipelining-friendly; hardwired control; compiler optimised; emphasises fast common operations.'
          ] },
        { q: 'Explain different types of mapping techniques used in cache memory. How does hit ratio depend on different types of mapping?', marks: 8, year: 'Dec 2019 / Mar 2021', type: 'subjective',
          a: [
            '**Direct mapping:** block j maps to line j mod m — one possible line only; cheapest (1 comparator) but conflict misses reduce hit ratio.',
            '**Fully associative:** any block anywhere — best hit ratio, most expensive (compare against all lines).',
            '**Set-associative k-way:** block maps to one of k lines in a set — middle ground; larger k → hit ratio approaches fully associative.',
            '**Hit ratio dependency:** Hit ratio (fully assoc.) ≥ Hit ratio (set-assoc, larger k) ≥ Hit ratio (direct). Direct mapping thrashes with loops competing for same line; associativity reduces conflict misses → higher hit ratio.'
          ] },
        { q: 'Explain the representation of floating point number in computer. Describe the IEEE format. What is NaN?', marks: 10, year: 'Dec 2019', type: 'subjective',
          a: [
            'Floating point: `(−1)^S × M × 2^(E−bias)` — sign bit S, mantissa M (normalised, implied leading 1), exponent E.',
            '**IEEE-754 single:** 1 sign + 8 exponent (bias 127, stored excess-127) + 23 fraction = 32 bits; **double:** 1 + 11 (bias 1023) + 52 = 64 bits.',
            'Normalised numbers have exponent ≠ 0 and ≠ all ones. Exponent all zeros + fraction 0 = ±0; all ones + fraction 0 = ±∞; all ones + fraction ≠ 0 = **NaN (Not a Number)** — result of invalid operations like 0/0 or √−4. Example NaN: exponent = 255, mantissa nonzero.'
          ] },
        { q: 'What is Flynn\'s classification? Discuss in details with examples.', marks: 8, year: 'Dec 2019 / Mar 2021', type: 'subjective',
          a: ['Four classes from instruction-stream × data-stream: **SISD** (single sequential processor — classic PC), **SIMD** (array/vector processors, GPU, NEON), **MISD** (rare — e.g. space shuttle primary flight computer voting), **MIMD** (multi-core PCs, clusters, distributed computing). Von Neumann machine = SISD.'] },
        { q: 'Explain instruction pipeline with suitable example and diagram.', marks: 8, year: 'Dec 2019', type: 'subjective',
          a: ['Split execution into stages F1–F5 (Fetch, Decode, Execute, Memory, Write-back). With 1 clock/stage: instruction 1 enters F1 at cycle 1; instruction 2 enters F1 at cycle 2 while I1 is in F2… Draw the space–time (pipeline) diagram — a staircase pattern. For 4 instructions in 5 stages: total = 5 + (4−1) = 8 cycles vs 20 without pipeline → speedup approaching 5.'] },
        { q: 'Differentiate virtual memory and cache memory. What is replacement algorithm?', marks: 6, year: 'Dec 2019 / Mar 2021', type: 'subjective',
          a: [
            '**Cache:** small fast SRAM between CPU and main memory; block granularity; transparent to programmer; reduces average memory access time.',
            '**Virtual memory:** large logical address space backed by disk; page granularity; lets programs run larger than physical RAM; managed by OS+MMU.',
            'Similarity: both use locality & mapping; difference: size/speed/media/granularity/management.',
            '**Replacement algorithm:** decides which victim to evict when full — FIFO, LRU (least recently used), Optimal (Belady, theoretical), LFU. Used in both cache line replacement and page replacement.'
          ] },
        { q: 'What is hit ratio? If hits = 10 and misses = 4, find the hit ratio. Cache access 8 ns, memory 65 ns (or 80 ns), hit ratio 90% — find average access time.', marks: 8, year: 'Dec 2018 / Mar 2023', type: 'program',
          a: [
            '**Hit ratio** = successful cache accesses / total accesses = 10/(10+4) = **0.714 ≈ 71.4%**.',
            'Average memory access time = `H × Tc + (1−H) × Tm`.',
            'Example: H = 0.9, Tc = 8 ns, Tm = 65 ns → 0.9×8 + 0.1×65 = 7.2 + 6.5 = **13.7 ns**.',
            'With Tm = 80 ns: 0.9×8 + 0.1×80 = 7.2 + 8 = **15.2 ns**.'
          ] },
        { q: 'What is a typical use of the following: direct mapping advantage/disadvantage & set-associative hit ratio (MCQ style, Jun 2022).', marks: 2, year: 'Jun 2022', type: 'short',
          a: ['Direct mapping is simple & fast (single comparator, no replacement policy needed) but suffers conflict misses. Set-associative gives better hit ratio than direct for same cache size because a block can reside in any of k lines of a set.'] },
        { q: 'Differentiate programmed I/O, interrupt and DMA (Mar 2021 group B).', marks: 8, year: 'Mar 2021', type: 'subjective',
          a: ['**Programmed I/O:** CPU polls status flags in a loop — wastes cycles. **Interrupt-driven:** CPU notified via interrupt when device ready — efficient, needs ISR/priorities. **DMA:** dedicated controller moves **blocks** of data directly between device and memory, CPU only initialises and gets completion interrupt — highest throughput, uses cycle stealing/bus mastering.'] }
      ],
      extra: [
        { q: 'What is the difference between vertical and horizontal microprogramming?', marks: 4, type: 'revision',
          a: ['**Horizontal:** wide microinstruction, each bit/group directly controls a signal — maximum parallelism, no decoding, long control word, faster. **Vertical:** narrow, encoded fields needing decoding — fewer bits, sequential micro-ops, easier to write but slower.'] },
        { q: 'Compute: cache 10 ns, memory 100 ns, hit ratio 0.95 — average access time?', marks: 3, type: 'revision',
          a: ['AMAT = 0.95×10 + 0.05×100 = 9.5 + 5 = **14.5 ns**.'] },
        { q: 'Show the pipeline diagram for 3 instructions in 4 stages. How many cycles are needed?', marks: 4, type: 'revision',
          a: ['Cycles = k + n − 1 = 4 + 3 − 1 = **6 cycles**. Draw space–time diagram: each instruction shifted one column per stage; ideal speedup = k = 4×.'] },
        { q: 'What is carry-look-ahead adder and why used?', marks: 3, type: 'revision',
          a: ['A CLA computes all carry bits **in parallel** using generate (G) and propagate (P) terms instead of ripple-carry — reduces carry delay from O(n) to O(log n), speeding up addition in CPUs.'] },
        { q: 'Differentiate between hardwired and microprogrammed control (quick 4-point).', marks: 4, type: 'revision',
          a: ['Speed: hardwired faster. Flexibility: micro-programmed easier to modify/add instructions. Cost: micro needs control ROM. Design complexity: hardwired complex combinational logic; micro simpler sequential design. Used in: RISC vs CISC respectively.'] },
        { q: 'What is a vector instruction? Give an example.', marks: 3, type: 'revision',
          a: ['An instruction that performs an operation on **an entire vector/array** at once: `VADD V1, V2, V3` adds two arrays element-wise — exploits data parallelism, reduces instruction fetch overhead (vector processors, SIMD ISAs like SSE/AVX).'] },
        { q: 'Explain: control memory, address sequencing, dispatch in microprogrammed CU.', marks: 6, type: 'revision',
          a: ['**Control memory:** ROM holding micro-routines. **Address sequencing:** micro-sequencer picks next microaddress — via increment (sequential), unconditional jump, or conditional branch on status flags. **Dispatch:** IR opcode maps (through a mapping ROM) to the starting microaddress of that instruction\'s routine.'] }
      ]
    },
    /* ===== UNIT 3 ===== */
    {
      id: 'u3', no: 3, title: 'Introduction to Microprocessor Architecture — Intel 8086', hours: 10, module: 'B',
      topics: [
        {
          id: 'c7u3t1', title: 'Instruction set & architecture design principles (programmer\'s view)',
          video: 'microprocessor instruction set architecture design principles programmer view',
          body: [
            ['ul', [
              '**Instruction set:** the complete collection of machine instructions a processor supports — data transfer (MOV, XCHG), arithmetic (ADD, SUB, MUL), logical (AND, OR, NOT), shift/rotate (SHL, ROR), control transfer (JMP, CALL, RET), string ops (MOVS, CMPS), stack ops (PUSH, POP), I/O (IN, OUT).',
              'Design principles from programmer\'s perspective: **registers vs memory operands**, addressing modes, instruction formats/lengths, data types supported (byte/word/dword), condition flags, interrupt model.',
              'Key concepts: **word size** (8086 = 16-bit), endianness (x86 = **little-endian**), instruction encoding length (variable in CISC).'
            ]],
            ['kp', 'Instruction set = categories of machine ops; 8086 is 16-bit little-endian CISC with variable-length instructions.'],
            ['exam', 'Mar 2023: explain addressing modes of 8086; general instruction-format questions.']
          ]
        },
        {
          id: 'c7u3t2', title: 'Intel 8086: block diagram, pin functions, registers & segmentation',
          video: '8086 microprocessor block diagram pin configuration registers segmentation explained',
          body: [
            ['h', 'Block diagram'],
            ['ul', [
              '**BIU (Bus Interface Unit):** fetches instructions from memory via queues (6-byte **instruction queue**), manages segment:offset physical address generation, drives address/data/status buses.',
              '**EU (Execution Unit):** decodes & executes instructions, contains **ALU, general registers, flags, control system** — tells BIU what to fetch next.',
              'Together: EU works while BIU prefetches → **overlapped fetch/execute**.'
            ]],
            ['h', 'Registers'],
            ['table', {
              head: ['Type', 'Registers'],
              rows: [
                ['Data (16-bit)', '**AX** (AH+AL), **BX** (BH+BL), **CX**, **DX** — general/accumulator, base, count, data'],
                ['Pointer/Index', '**SP** stack pointer, **BP** base pointer, **SI** source index, **DI** destination index'],
                ['Segment', '**CS** code, **DS** data, **SS** stack, **ES** extra'],
                ['Control', '**IP** instruction pointer, **FLAGS** (CF, PF, AF, ZF, SF, TF, IF, DF, OF)']
              ]
            }],
            ['h', 'Segmentation'],
            ['ul', [
              '8086 addresses 1 MB using **segment:offset** — `physical = segment×16 + offset` (segment shifted left 4 bits).',
              'Allows 16-bit registers to address 1 MB and simplifies relocatable/overlapping code.',
              'Max segment size 64 KB; a program can be split into code/data/stack segments.'
            ]],
            ['h', 'Pins & modes (highlights)'],
            ['ul', [
              'Address/data pins **AD15–AD0** (multiplexed), A19–A16/S3–S6 status, control: **RD#**, **WR#**, **M/IO#**, **BHE#** (high-byte enable), **INTR**, **NMI**, **INTA#**, **RESET**, **CLK**, **READY**, **TEST#**.',
              '**MIN mode** (single processor, `MN/MX#` tied high): CPU generates control signals itself.',
              '**MAX mode** (multiprocessor, tied low): uses **8288 bus controller** to generate signals; supports lock, RQ/GT for coprocessors.'
            ]],
            ['kp', 'Physical address = **segment×16 + offset**. BIU fetches/queues; EU executes. AX..DX, SP/BP/SI/DI, CS/DS/SS/ES, IP/FLAGS. 8086 = 1 MB, 16-bit, little-endian.'],
            ['exam', 'Mar 2023: pin diagram of 8086 (5), min/max mode (4); Jan 2024: BIU & EU functions; address bus 20-bit MCQs.']
          ]
        },
        {
          id: 'c7u3t3', title: '8086 addressing modes & instruction set; interrupt mechanism',
          video: '8086 addressing modes immediate direct indirect indexed interrupt mechanism',
          body: [
            ['h', 'Addressing modes (8086)'],
            ['ul', [
              '**Immediate:** operand in instruction — `MOV AX, 1234H`.',
              '**Register:** `MOV AX, BX`.',
              '**Direct (absolute):** address in instruction — `MOV AX, [1234H]` / `MOV AL, [500]`.',
              '**Register indirect:** address in BX/SI/DI — `MOV AX, [BX]`.',
              '**Based:** `[BX+disp]`, `[BP+disp]`.',
              '**Indexed:** `[SI+disp]`, `[DI+disp]`.',
              '**Based-indexed:** `[BX+SI]`, `[BP+DI+disp]` — array of structures.',
              '**String addressing:** SI (source), DI (destination) with DS/ES segments.'
            ]],
            ['h', 'Interrupt mechanism'],
            ['ul', [
              '**Interrupt** = asynchronous signal/temporary halt requesting service — hardware (**INTR** maskable, **NMI** non-maskable) or software (**INT n**).',
              'Flow: INTA cycle → vector number → push FLAGS, CS, IP → load ISR address from IVT (interrupt vector table at 0000:0000, 256 × 4 bytes) → execute ISR → IRET pops IP, CS, FLAGS.',
              '`CLI/STI` clear/set interrupt flag (mask/unmask INTR).'
            ]],
            ['kp', 'IVT at address 0; vector = 4 bytes; INT pushes FLAGS, CS, IP; **INTR** maskable, **NMI** not; `MOV AX,[BX+SI]` = based-indexed.'],
            ['exam', 'Dec 2019: describe 5 addressing modes with examples (6); vectored interrupt short note; interrupt mechanism in syllabus.']
          ]
        }
      ],
      pyq: [
        { q: 'Write the difference between minimum mode and maximum mode in 8086 microprocessor. Explain BIU and EU.', marks: 8, year: 'Jan 2024 / Mar 2023', type: 'subjective',
          a: [
            '**Minimum mode:** single-processor system; `MN/MX#` = 1; CPU itself generates all bus control signals (RD#, WR#); simpler & cheaper.',
            '**Maximum mode:** multiprocessor systems; `MN/MX#` = 0; an external **8288 bus controller** generates control signals; supports **LOCK**, **RQ/GT** (bus arbitration with coprocessors like 8087), multiple buses.',
            '**BIU:** fetches instructions from memory, forms physical addresses (segment×16+offset), maintains the 6-byte instruction queue, interfaces with system buses.',
            '**EU:** decodes instructions, executes them, contains ALU, registers and flags — issues fetch requests to BIU. Their **overlap** improves performance (no idle fetch cycles).'
          ] },
        { q: 'Explain with examples any four addressing modes available in 8086.', marks: 8, year: 'Jan 2024 / Mar 2023', type: 'subjective',
          a: [
            '**Immediate:** `MOV AX, 05H` — operand inside instruction.',
            '**Direct:** `MOV CX, [2000H]` — 16-bit address in instruction; data from DS:2000H.',
            '**Register indirect:** `MOV BX, [SI]` — effective address in SI.',
            '**Based-indexed:** `MOV AX, [BX+DI]` — address = BX + DI (+disp) — used to access array elements/structures.',
            'Also: register mode `ADD AX, BX`; autoincrement string mode with SI/DI.'
          ] },
        { q: 'Describe the flag register of 8086 microprocessor.', marks: 6, year: 'Dec 2019', type: 'subjective',
          a: ['16-bit FLAGS with status & control flags: **CF** carry, **PF** parity, **AF** auxiliary carry (BCD), **ZF** zero, **SF** sign, **TF** trap, **IF** interrupt enable, **DF** direction (string ops), **OF** overflow. Status flags reflect ALU results (used by conditional jumps JZ, JC…); control flags change machine behaviour (IF, DF, TF). Upper 5 bits unused/fixed.'] },
        { q: 'Draw the pin diagram of 8086 microprocessor.', marks: 5, year: 'Mar 2023', type: 'subjective',
          a: ['40-pin DIP. Group the pins: **AD15–AD0** (multiplexed address/data), **A19/S6–A16/S3** (status multiplexed), **BHE#/S7**, **RD#**, **WR#**, **M/IO#**, **DT/R#**, **DEN#**, **ALE**, **INTA#**, **INTR**, **NMI**, **HOLD/HOLDA**, **RESET**, **READY**, **CLK**, **TEST#**, **MN/MX#**, **Vcc, GND**. Explain multiplexing: ALE latches the address part from AD lines.'] },
        { q: 'Explain the zero address instructions to evaluate X = (A+B)*(C+D). What is an example of zero-address instruction?', marks: 8, year: 'Jan 2024', type: 'program',
          a: [
            'Zero-address instructions operate on the **stack** (implied operands): PUSH/POP, ADD, MUL pop operands from stack top.',
            '```nasm\nPUSH A ; PUSH B\nADD       ; stack: A+B\nPUSH C ; PUSH D\nADD       ; stack: (A+B) (C+D)\nMUL       ; stack: (A+B)*(C+D)\nPOP X\n```',
            '**Example zero-address instruction:** `ADD` (or `MUL`, `PUSH`, `POP`) — operands implicitly the top of stack.'
          ] },
        { q: 'Which of the following are example of zero address instructions? (a) push (b) load A (c) move R1,A (d) store x — Jan 2024 MCQ.', marks: 2, year: 'Jan 2024', type: 'short',
          a: ['**(a) push** — stack operations need no explicit address (zero-address). `load A`/`store x` are one-address (accumulator/absolute); `move R1,A` uses register addressing.'] },
        { q: 'Differentiate between MOV AL, 65 results (MCQ) — what does MOV AL,65 store?', marks: 2, year: 'Jan 2024', type: 'short',
          a: ['`MOV AL, 65` stores **decimal 65 = 41H** — in binary `0100 0001` in AL. (Watch MCQ options: 41H vs 40H vs ASCII tricks.)'] },
        { q: 'What is a page map table? What is a page fault?', marks: 4, year: 'Jan 2024', type: 'short',
          a: ['**Page map (page) table:** OS/maintained table mapping **virtual page numbers → physical frame numbers** (plus valid/permission bits) — the hardware walks it (or uses a TLB cache) to translate addresses.', '**Page fault:** raised when a program accesses a page **not currently in main memory** (present bit = 0) — the OS must fetch it from disk.'] },
        { q: 'What is an interrupt? Differentiate maskable and non-maskable interrupts.', marks: 4, year: 'Jun 2023 pattern', type: 'revision',
          a: ['An **interrupt** is a hardware/software signal that suspends normal execution to run an ISR. **Maskable (INTR):** can be disabled with CLI (IF=0) — used for devices; priority handled by PIC (8259). **Non-maskable (NMI):** cannot be disabled — reserved for critical events (power failure, parity errors).'] }
      ],
      extra: [
        { q: 'Calculate physical address: DS = 2000H, offset = 0500H.', marks: 2, type: 'revision',
          a: ['Physical = segment×16 + offset = 20000H + 0500H = **20500H**.'] },
        { q: 'What is the difference between BIU and EU? How do they overlap?', marks: 4, type: 'revision',
          a: ['BIU handles **bus activities** (fetch, physical addressing, queue); EU **decodes/executes**. While EU executes instruction k from the queue, BIU fetches k+1, k+2 — overlapped operation removes fetch idle time.'] },
        { q: 'Write short note: instruction queue of 8086.', marks: 3, type: 'revision',
          a: ['A **6-byte FIFO** in BIU that prefetches upcoming instructions — smooths the fetch/execute pipeline and hides memory latency. EU consumes bytes from the queue; jumps flush it.'] },
        { q: 'List the general registers of 8086 and their special roles.', marks: 4, type: 'revision',
          a: ['AX (accumulator, AX=AH:AL), BX (base/index addressing), CX (loop/string counter, CH:CL), DX (data/I/O port, DX:AX for multiply results), SP (stack top), BP (stack-frame base), SI/DI (string/index), IP (next instruction), FLAGS.'] },
        { q: 'What is the function of ALE signal?', marks: 2, type: 'revision',
          a: ['**Address Latch Enable** — a strobe that tells external latches to capture the **address portion** from the multiplexed AD lines at the start of a bus cycle, separating address from data.'] },
        { q: 'How many pages can be represented with 24-bit logical address and 2^11 addresses per page? (Jan 2024 MCQ style)', marks: 3, type: 'revision',
          a: ['Total logical space = 2²⁴ words/bytes; per page = 2¹¹ → number of pages = 2²⁴ / 2¹¹ = **2¹³ = 8192 pages**.'] }
      ]
    },
    /* ===== UNIT 4 ===== */
    {
      id: 'u4', no: 4, title: 'Assembly Language Programming', hours: 9, module: 'B',
      topics: [
        {
          id: 'c7u4t1', title: 'Simple assembly programs: logical, branch and call instructions',
          video: '8086 assembly language program examples MOV ADD JMP CALL tutorial',
          body: [
            ['h', 'Common instructions'],
            ['ul', [
              '**Data transfer:** `MOV dst, src`, `XCHG`, `LEA` (load effective address), `PUSH/POP`.',
              '**Arithmetic:** `ADD, SUB, INC, DEC, MUL, DIV, NEG`.',
              '**Logical:** `AND, OR, XOR, NOT, TEST`.',
              '**Shift/rotate:** `SHL, SHR, SAR, ROL, ROR`.',
              '**Branch:** `JMP label`, conditional `JZ, JNZ, JC, JNC, JL, JG, JE…`, loop `LOOP label` (uses CX).',
              '**Call/return:** `CALL proc` (pushes return address), `RET` (pops it).',
              '**Compare:** `CMP a, b` sets flags only (then conditional jump).'
            ]],
            ['code', '; find greater of AX, BX\nMOV AX, 5\nMOV BX, 9\nCMP AX, BX\nJGE SKIP\nMOV AX, BX      ; AX = max\nSKIP:\nNOP'],
            ['kp', '`CMP` doesn\'t store result — it sets flags for conditional jumps. `LOOP` decrements CX and jumps while CX≠0.'],
            ['exam', 'Syllabus: “assembly programs involving logical, branch and call instructions”.']
          ]
        },
        {
          id: 'c7u4t2', title: 'Sorting, evaluation of arithmetic expressions & string manipulation in assembly',
          video: '8086 assembly language sorting program string manipulation example',
          body: [
            ['h', 'Sorting (bubble sort sketch)'],
            ['code', '; bubble sort array at 500H, CX = n\nMOV SI, 500H\nMOV CX, 4        ; passes\nOUTER: MOV BX, CX\n       MOV SI, 500H\nINNER: MOV AL, [SI]\n       INC SI\n       CMP AL, [SI]\n       JBE NOSWAP\n       XCHG AL, [SI]\n       MOV [SI-1], AL\nNOSWAP: DEC BX\n       JNZ INNER\n       LOOP OUTER'],
            ['ul', [
              '**Arithmetic expression evaluation:** evaluate sub-expressions into registers or the stack, combine with ADD/SUB/MUL — e.g. `(A+B)*(C+D)` computed with temp registers or PUSH/POP.',
              '**String manipulation:** use SI/DI with `MOVSB/CMPSB/SCASB`, `REP` prefix; or simple loops counting/changing characters (e.g. length, case conversion).',
              '**Assembler directives:** `ORG` (origin), `EQU` (equate), `DB/DW` (define byte/word data), `END`, `PROC/ENDP` (procedure), `ASSUME`, `LABEL`.'
            ]],
            ['exam', 'Syllabus explicitly lists: “sorting, evaluation of arithmetic expressions, string manipulation, assembler directives, procedures and macros”.']
          ]
        },
        {
          id: 'c7u4t3', title: 'Procedures and macros in assembly',
          video: 'assembly language procedures macros PROC ENDP MACRO tutorial',
          body: [
            ['h', 'Procedures (subroutines)'],
            ['code', 'MAX PROC NEAR\n    CMP AX, BX\n    JGE M1\n    MOV AX, BX\nM1: RET\nMAX ENDP\n\n    CALL MAX        ; pushes return IP, jumps\n    RET             ; pops return IP'],
            ['ul', [
              'A **procedure** is a reusable code block invoked with `CALL`/`RET`; stack stores return address (supports nesting/recursion).',
              'Parameter passing via registers, memory or stack; `PUSH/POP` save–restore registers.'
            ]],
            ['h', 'Macros'],
            ['code', 'PRINTMAC MACRO MSG\n    LEA DX, MSG\n    MOV AH, 09H\n    INT 21H\nENDM\n    PRINTMAC HELLO   ; expands inline'],
            ['ul', [
              'A **macro** is a *textual substitution* — assembler replaces each invocation with the macro body (no CALL/RET overhead, code grows).',
              'Procedure = one copy, called (smaller code, runtime jump); Macro = many copies expanded (faster, larger code).'
            ]],
            ['kp', 'PROC/ENDP + CALL/RET = procedure (stack return). MACRO/ENDM = inline expansion (no jump). Directives like ORG, DB set layout/data.'],
            ['exam', 'Syllabus: “assembler directives, procedures and macros” — typical short-note 4-mark question.']
          ]
        }
      ],
      pyq: [
        { q: 'Write an assembly program to sort a list of numbers (bubble sort).', marks: 8, year: 'Common pattern', type: 'program',
          a: ['Use nested loops: outer pass counter in CX, inner compare adjacent bytes via SI, swap with XCHG/MOV when out of order, `LOOP` instructions for decrement-and-jump. Present with comments and explain each instruction\'s role — see topic code for a complete annotated version.'] },
        { q: 'Write an assembly program to evaluate the arithmetic expression X = (A+B)*(C+D).', marks: 8, year: 'Common pattern', type: 'program',
          a: ['```nasm\nMOV AX, A\nADD AX, BX       ; AX = A+B (if B in BX)\nPUSH AX\nMOV AX, C\nADD AX, D        ; AX = C+D\nPOP CX           ; CX = A+B\nMUL CX           ; DX:AX = product\nMOV X, AX\n```', 'Explain PUSH/POP usage for intermediate results and MUL operand conventions (AX × r/m → DX:AX).'] },
        { q: 'Differentiate between a procedure and a macro.', marks: 4, year: 'Common', type: 'subjective',
          a: ['**Procedure:** defined once with PROC/ENDP, invoked via CALL — return address on stack, code size smaller, jump overhead at runtime, supports recursion.', '**Macro:** defined with MACRO/ENDM, expanded textually at each use — no CALL/RET, faster (no jump), but code size increases with each expansion; parameters substituted by the assembler.'] },
        { q: 'What are assembler directives? List common ones with purpose.', marks: 5, year: 'Common', type: 'subjective',
          a: ['Directives tell the **assembler** how to assemble (not executed by CPU): `ORG` set location counter; `EQU` name a constant; `DB/DW/DD` define data; `END` end of source; `PROC/ENDP` procedure boundaries; `ASSUME` segment-register mapping; `LABEL`/`EQU` aliases; `MACRO/ENDM` macro definitions.'] },
        { q: 'Write an assembly program to find the largest number in an array.', marks: 6, year: 'Common', type: 'program',
          a: ['Load first element into AL as max; loop through array with SI: `CMP [SI], AL`; if greater `MOV AL,[SI]`; increment SI; loop with CX counter; store AL as result. Explain conditional jumps (JA/JB) and flag usage.'] },
        { q: 'Write an assembly program for string length counting.', marks: 6, type: 'revision',
          a: ['```nasm\nLEA SI, STR\nXOR CX, CXCNT: MOV AL, [SI]\nCMP AL, 0\nJE DONE\nINC CX\nINC SI\nJMP CNT\nDONE: ; CX = length\n```', 'Or use `SCASB` with `REPNE` scanning for 0 — CX ends as remaining count.'] },
        { q: 'Explain how call instruction works internally (stack operations).', marks: 4, type: 'revision',
          a: ['`CALL proc`: (1) push **return address (IP)** onto the stack (SP−2), (2) load target offset into IP → execution continues at proc. `RET`: pop IP back from stack (SP+2). Nested/recursion works because each call pushes a new return address (LIFO).'] },
        { q: 'Differentiate between MOV and LEA.', marks: 3, type: 'revision',
          a: ['`MOV AX, [BX]` loads the **content** at the address; `LEA AX, [BX+5]` loads the **address itself** (offset) without accessing memory — useful for computing pointer values.'] }
      ],
      extra: [
        { q: 'Write an assembly program to find the largest number in an array of bytes.', marks: 6, type: 'program',
          a: ['```nasm\nMOV CX, 08H; LEA SI, ARR; MOV AL, [SI]; DEC CX\nNEXT: INC SI; CMP AL, [SI]; JAE SKIP; MOV AL, [SI]\nSKIP: DEC CX; JNZ NEXT; MOV LARGE, AL\n```', 'AL holds the max after the loop; store it to LARGE.'] },
        { q: 'Differentiate between near call and far call.', marks: 4, type: 'revision',
          a: ['**Near call:** target in the **same code segment** — only IP (return offset) is pushed; jump uses intra-segment offset. **Far call:** target in a **different segment** — both CS and IP are pushed; `RET FAR` pops both. Near = faster (1 word push), far = needed for cross-segment/library calls.'] },
        { q: 'What are directives and macros in 8086 assembly? Give examples.', marks: 4, type: 'revision',
          a: ['**Directives** tell the ASSEMBLER what to do (no CPU execution): `DB/DW` define bytes/words, `EQU` equate, `END`, `ORG`. **Macros** are named parameterised instruction blocks expanded at assembly time (`MACRO`/`ENDM`) — reduce repetition of instruction sequences.'] },
        { q: 'Write the 8086 instruction to implement: (a) swap two registers (b) push AX, BX then pop in reverse.', marks: 4, type: 'revision',
          a: ['(a) `XCHG AX, BX` (or via AX temp: `MOV CX,AX; MOV AX,BX; MOV BX,CX`). (b) `PUSH AX; PUSH BX; POP CX; POP DX` — BX ends in CX and AX in DX (LIFO order).'] },
        { q: 'What is the significance of the direction flag (DF) in string instructions?', marks: 3, type: 'revision',
          a: ['DF controls whether SI/DI **increment (DF=0, forward)** or **decrement (DF=1, backward)** after each string operation (`MOVS`, `SCAS`, `CMPS`). `CLD` clears DF (normal forward processing); `STD` sets it for reverse copies/scan from the end.'] }
      ]
    },
    /* ===== UNIT 5 ===== */
    {
      id: 'u5', no: 5, title: 'Memory & Digital Interfacing — Cache, Virtual Memory, Decoding', hours: 15, module: 'C',
      topics: [
        {
          id: 'c7u5t1', title: 'Addressing, address decoding & interfacing RAM, ROM, EPROM',
          video: 'address decoding memory interfacing RAM ROM EPROM chip select tutorial',
          body: [
            ['ul', [
              '**Memory addressing:** each byte has a unique address; a chip of size S needs `log₂S` address lines; unused upper lines feed **decoding logic** to produce **chip select (CS)**.',
              '**Address decoding:** combinational logic (AND/decoder like 74138) decides *which* chip a given address range maps to — **partial** vs **full decoding** (full avoids aliasing).',
              '**Interfacing RAM:** connect address lines A0..An, data lines D0..D7 (tristate buffers), control: `CS`, `OE#` (read), `WE#` (write) from RD#/WR# + decoder output.',
              '**ROM/EPROM:** read-only (no WE#); **EPROM** (e.g. 2716/2764) is erased by **UV light** through its quartz window, programmed with higher voltage; **EEPROM/Flash** electrically erasable.',
              'Alignment & wait states: slower memories use READY line.'
            ]],
            ['kp', 'Chip select comes from address decoding; RAM needs OE#/WE#, ROM only OE#. EPROM = UV erasable, window on chip.'],
            ['exam', 'Syllabus: “interfacing RAM, ROM, EPROM”; Jan 2024: “interface RAM/ROM/EPROM to 8086, use of EPROM”.']
          ]
        },
        {
          id: 'c7u5t2', title: 'Programmable peripheral interface (8255) basics',
          video: '8255 programmable peripheral interface PPI modes ports tutorial',
          body: [
            [
              'p',
              'The **8255A PPI** provides general-purpose parallel I/O: three 8-bit ports — **A, B, C** — plus a control register, interfaced to the CPU data bus with RD#/WR#/CS and A0–A1 selecting ports.'
            ],
            ['ul', [
              '**Modes:** *Mode 0* (basic I/O, strobe-less), *Mode 1* (strobe/handshake I/O with C as handshake lines), *Mode 2* (bidirectional bus on port A, for 8086).',
              'Control word sets port directions/mode; bit set/reset mode for individual PC lines.',
              'Used for switches/LEDs/keyboards/interfacing peripherals — the standard “programmable peripheral interface” of the syllabus.'
            ]],
            ['kp', '8255: ports A/B/C + control word; modes 0/1/2. Control register via A0A1=11.'],
            ['exam', 'Syllabus lists “programmable peripheral interface” — usually a short note: define, ports, modes.']
          ]
        },
        {
          id: 'c7u5t3', title: 'Cache memory: mapping techniques & hit ratio',
          video: 'cache memory direct mapping associative set associative hit ratio calculation',
          body: [
            ['p', 'A small, fast **SRAM** between CPU and main memory exploiting **temporal & spatial locality** — stores frequently used blocks.'],
            ['ul', [
              '**Block/line:** unit of transfer (e.g. 16–64 bytes). Tag + index + offset divide an address.',
              '**Direct mapping:** line = (block #) mod (#lines) — one home line; cheap; conflict misses.',
              '**Fully associative:** any block in any line — best hit ratio; expensive comparators.',
              '**Set-associative (k-way):** line = mod (#sets), k choices inside set — balanced (typical 4-way/8-way).',
              '**Hit ratio H** = hits/accesses. **AMAT = H×Tc + (1−H)×Tm** (or with miss penalty: `Tc + (1−H)×penalty`).',
              '**Replacement:** LRU, FIFO, Random — for set/full associativity.',
              'Write policies: **write-through** (immediate to memory, simple, more traffic) vs **write-back** (on eviction, faster, needs dirty bit).'
            ]],
            ['kp', 'AMAT = H·Tcache + (1−H)·Tmemory. Direct →1 line mapping; fully assoc → any; k-way → k lines per set. LRU most common replacement.'],
            ['exam', 'Dec 2017/2018/2019/2021: “cache mapping + hit ratio numerical” — nearly every year! e.g. 32GB memory, 32KB cache, 1KB block → tag bits question.']
          ]
        },
        {
          id: 'c7u5t4', title: 'Virtual memory: logical/physical address, paging, TLB & page tables',
          video: 'virtual memory paging logical physical address TLB page fault explained animation',
          body: [
            ['ul', [
              '**Virtual (logical) memory:** technique making the program *appear* to have a large memory by using **disk** as extension of RAM; each process gets its own address space.',
              '**Logical address** (virtual, generated by program) vs **Physical address** (actual RAM location) — MMU translates.',
              '**Paging:** fixed-size pages (virtual) ↔ frames (physical); page table maps page# → frame#; `physical = frame# × page_size + offset`.',
              '**Page fault:** referenced page not in RAM → OS loads it from disk (replacement algorithm chooses victim — LRU/FIFO).',
              '**TLB:** cache of recent page-table entries; hit → translation in one step; miss → memory page-table walk (**hit ratio** of TLB high since tables are small & hot).',
              '**Advantages:** large programs, multiprogramming, memory protection (per-process tables), no external fragmentation (internal only).'
            ]],
            ['code', 'logical: [ page# | offset ]  --TLB/page table-->  physical: [ frame# | offset ]\nphysical_addr = frame# * 4096 + offset   (4 KB pages)'],
            ['kp', 'Virtual memory = disk-backed large address space; **TLB caches page translations**; page fault = page not in RAM. Address bus width → memory size: 32-bit → 4 GB (Jan 2024 MCQ).'],
            ['exam', 'Dec 2019/2021: virtual memory short note; Jan 2024: page map table, page fault, 2⁴-bit address space pages calculation.']
          ]
        },
        {
          id: 'c7u5t5', title: 'Memory hierarchy, main memory organisation & interfacing concepts',
          video: 'memory hierarchy registers cache main memory secondary speed size comparison',
          body: [
            ['ul', [
              '**Hierarchy:** Registers → Cache → Main memory (RAM) → Secondary (HDD/SSD) — increasing capacity & decreasing speed/cost-per-byte.',
              '**16×8 organisation:** 16 addresses × 8-bit data = 128 bits total (Jun 2022 MCQ: 16×8 stores **128 bits**).',
              'Memory access time vs cycle time; **hit time**, **miss penalty**, **average access time**.',
              'Interfacing concerns: width matching (data bus), speed matching (READY/wait states), decoding (chip selects), tristate buffers, refresh (DRAM).',
              'Associative memory (CAM): searched by content not address — used in TLB/caches.'
            ]],
            ['kp', 'Faster+smaller at top of hierarchy (registers), bigger+slower at bottom (disk). 16×8 = 128 bits. DRAM needs refresh; SRAM (cache) does not.'],
            ['exam', 'Jun 2022: “16×8 organisation stores 128 bits”; “memory unit communicating directly with CPU = main memory”; MAR/MBR MCQs.']
          ]
        }
      ],
      pyq: [
        { q: 'Discuss the various mapping techniques used in cache memory with diagrams.', marks: 8, year: 'Mar 2023 / Jan 2024', type: 'subjective',
          a: [
            '**Direct mapping:** each block has exactly one line: `line = block mod n`; address split tag|index|offset; 1 comparator; simple but conflict misses.',
            '**Fully associative:** any block anywhere; tag compared against *all* lines in parallel; best hit ratio, highest cost; no index field (tag|offset).',
            '**Set-associative:** n sets, k lines each; index selects set, tag matches one of k lines; k=1 → direct, k=lines → fully associative — the practical compromise.',
            'Draw address formats for each and note hardware: comparators = 1 / all / k.'
          ] },
        { q: 'A typical computer system cache access time is 8 ns, main memory 65 ns, hit ratio 90%. Find average memory access time. What if hit ratio = 95%?', marks: 6, year: 'Mar 2023 / Jan 2024', type: 'program',
          a: ['AMAT = H×Tc + (1−H)×Tm.', 'H = 0.90 → 0.9×8 + 0.1×65 = 7.2 + 6.5 = **13.7 ns**.', 'H = 0.95 → 0.95×8 + 0.05×65 = 7.6 + 3.25 = **10.85 ns**.', 'Interpretation: higher hit ratio → average approaches cache speed.'] },
        { q: 'What is cache mapping? Write the direct cache mapping technique and its main disadvantage.', marks: 10, year: 'Mar 2023', type: 'subjective',
          a: [
            '**Mapping** = the rule deciding which cache line a memory block may occupy.',
            '**Direct mapping:** cache of N lines; memory block b always maps to line **b mod N**. Address = tag | line index | block offset. On access: index the line, compare tag — hit if equal, else replace that line.',
            '**Main disadvantage:** *conflict/thrashing misses* — two blocks competing for the same line keep evicting each other (e.g. loops using arrays separated by cache-size multiples), dropping hit ratio despite free lines elsewhere; inflexible placement.'
          ] },
        { q: 'What is biased exponent? Write IEEE formats for single and double precision.', marks: 8, year: 'Mar 2023 / Dec 2018', type: 'subjective',
          a: ['**Biased exponent:** stored exponent = actual + bias (single: bias **127**, double: **1023**) so all stored exponents are unsigned and ordered — simplifies hardware comparison and handling of negatives.', '**Single (32):** 1 sign | 8 exp | 23 mantissa. **Double (64):** 1 sign | 11 exp | 52 mantissa. Implied leading 1 for normalised numbers. Special: exp=0 → denormal/zero; exp=255/2047 → Inf/NaN.'] },
        { q: 'What is a TLB? How does it speed up virtual memory?', marks: 4, year: 'Dec 2019 / Mar 2021', type: 'short',
          a: ['**TLB (Translation Lookaside Buffer)** is a small associative cache of the most recently used page-table entries. Without it each access needs an extra memory read for the page table; with TLB, common translations complete in ~1 cycle → effective address translation cost drops dramatically (high TLB hit ratio due to locality).'] },
        { q: 'Differentiate between logical address and physical address. Who converts?', marks: 4, year: 'Jan 2024 pattern', type: 'short',
          a: ['**Logical/virtual address:** generated by the CPU/program — the address the process sees. **Physical address:** actual location in main memory. The **MMU** (memory management unit), using page tables/TLB (and segmentation registers), converts logical → physical.'] },
        { q: 'Write short notes: (a) DMA (b) Virtual memory (c) TLB', marks: 8, year: 'Mar 2021', type: 'short',
          a: ['**(a) DMA:** direct memory access by a controller for bulk device transfers without CPU per-byte work; modes burst/cycle-stealing; completion interrupt.', '(b) Virtual memory: OS-backed large address space via disk; paging; enables large programs & multiprogramming; page faults.', '(c) TLB: cache of page translations; avoids page-table memory walks; high hit ratio from locality.'] },
        { q: 'How can you interface RAM and ROM/EPROM to 8086? What is the use of EPROM?', marks: 8, year: 'Mar 2023', type: 'subjective',
          a: [
            'Connect address lines (A0..A11 for 4K chips) to the chip\'s A pins, data lines D0–D7/D0–D15 to data pins through transceivers; **address decoder** (e.g. 74138) uses upper address lines + M/IO# to generate **CS** for each chip\'s address range; control: `OE# ← RD#`, RAM also gets `WE# ← WR#`; ALE latches addresses; BHE# selects high byte for odd addresses.',
            '**EPROM use:** stores firmware/BIOS/monitor programs **non-volatilely** — can be erased (UV, ~20 min) and reprogrammed, allowing updates without replacing the chip; ideal for prototype/low-volume ROM code.'
          ] },
        { q: 'What is the use of BHE and A0 lines in 8086 memory interfacing?', marks: 4, type: 'revision',
          a: ['`A0=0, BHE#=0` → both bytes (word); `A0=0, BHE#=1` → low byte only; `A0=1, BHE#=0` → high byte only (odd address); `A0=1, BHE#=1` → none. They select byte lanes for 8-bit chips on the 16-bit bus.'] },
        { q: 'What does MAR stand for and what is its use? Also MBR/MDR.', marks: 3, year: 'Mar 2023 MCQ', type: 'revision',
          a: ['**MAR (Memory Address Register):** holds the address of the memory location to be accessed; sent out on the address bus. **MDR/MBR (Memory Buffer/Data Register):** holds the data read from or to be written to memory; connected to the data bus.'] },
        { q: 'Explain the write-back policy vs write-through.', marks: 4, year: 'Jun 2022', type: 'revision',
          a: ['**Write-through:** every cache write also updates memory immediately — consistent, simple, but more memory traffic. **Write-back:** writes only to cache (dirty bit set); memory updated only when the line is evicted — fewer memory writes, faster, but needs dirty tracking and recovery logic.'] }
      ],
      extra: [
        { q: 'Calculate: cache access 10 ns, memory access 100 ns, hit ratio 95% — find average access time.', marks: 4, type: 'revision',
          a: ['AMAT = h×Tc + (1−h)×Tm = 0.95×10 + 0.05×100 = 9.5 + 5 = **14.5 ns** (≈7× faster than pure memory access).'] },
        { q: 'In a byte-addressable system, main memory = 16 GB, block = 1 KB, cache = 64 MB — how many tag bits in direct mapping?', marks: 5, type: 'revision',
          a: ['Address = 34 bits (16 GB = 2³⁴). Block offset = 1 KB = 2¹⁰ → **10 bits**. Lines in cache = 64 MB / 1 KB = 2²⁶ / 2¹⁰ = 2¹⁶ → **index = 16 bits**. Tag = 34 − 16 − 10 = **8 bits**.'] },
        { q: 'What is a write miss? How does write-allocate handle it?', marks: 4, type: 'revision',
          a: ['A **write miss** = CPU writes to a block not present in cache. **Write-allocate:** fetch the block from memory first, then perform the write in cache (paired with write-back on eviction). Alternative (no-allocate): write straight to memory, leaving cache untouched — used for streaming writes.'] },
        { q: 'Compare SRAM and DRAM.', marks: 4, type: 'revision',
          a: ['**SRAM:** flip-flop cells, 6T/cell, no refresh, fast (ns), expensive, low density → **cache**. **DRAM:** 1T+capacitor cell, needs periodic refresh (~ms), slower, cheap, high density → **main memory**.'] },
        { q: 'Explain how virtual memory + demand paging work together.', marks: 5, type: 'revision',
          a: ['Virtual memory gives each process a large logical address space mapped to physical frames via page tables. **Demand paging** loads a page only when first referenced → if absent, **page fault** → OS fetches from disk into a free frame and resumes. Combined: more processes fit in RAM; only working set needs to be resident; TLB speeds address translation.'] }
      ]
    }
  ]
};
