/* PYQ archive — board question papers transcribed from the provided PYQ PDF
   (Dec 2017, Dec 2018, Dec 2019, Mar 2021, Jun 2022, Mar 2023, Jan 2024, Mar 2024) */
window.PYQ = {
  papers: [
    /* ================= DEC 2017 ================= */
    {
      id: 'dec2017-c', title: 'C Programming', subject: 'C Programming', code: '332(S)',
      year: 'Dec 2017', fullMarks: 70, time: '3 hours',
      instructions: 'Answer to Question No.1 is compulsory and to be answered first in a separate loose script (max 45 minutes). Answer any five questions from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'C is a (a) Middle level language (b) High level language (c) Low level language (d) none of these', marks: 1, options: ['Middle level language', 'High level language', 'Low level language', 'none of these'], ans: 0 },
          { n: 'ii', text: 'If a is an integer variable, a = 5/2; will return a value', marks: 1, options: ['2.5', '3', '2', '0'], ans: 2 },
          { n: 'iii', text: 'The break statement is used to exit from (a) an if statement (b) a for loop (c) a program (d) the main() function', marks: 1, options: ['an if statement', 'a for loop', 'a program', 'the main() function'], ans: 1 },
          { n: 'iv', text: 'A do-while loop is useful when we want the statements within the loop to be executed', marks: 1, options: ['only once', 'at least once', 'more than once', 'none of the above'], ans: 1 },
          { n: 'v', text: 'Array is a collection of', marks: 1, options: ['different data types scattered throughout memory', 'the same data type scattered throughout memory', 'the same data type placed next to each other in memory', 'different data types placed next to each other in memory'], ans: 2 },
          { n: 'vi', text: 'If arr[]={1,2,5,7,9}; what is sizeof(arr[3])?', marks: 1, options: ['1', '2', '3', '4 bytes (size of int)'], ans: 3 },
          { n: 'vii', text: 'ASCII code for a — z ranges from', marks: 1, options: ['0 — 26', '35 — 81', '97 — 123', 'none of the above'], ans: 2 },
          { n: 'viii', text: 's1="HI", s2="HELLO", s3="BYE". How can we concatenate the three strings?', marks: 1, options: ['strcat(s1,s2,s3)', 'strcat(s1,strcat(s2,s3))', 'strcpy(s1,s2,s3)', 'strcpy(s1,strcpy(s2,s3))'], ans: 1 },
          { n: 'ix', text: 'A string is terminated by a (a) \\0 (b) \\n (c) 0 (d) \\', marks: 1, options: ['\\0', '\\n', '0', '\\'], ans: 0 },
          { n: 'x', text: 'The default storage class of a local variable is', marks: 1, options: ['auto', 'static', 'register', 'extern'], ans: 0 },
          { n: 'xi', text: '*(&num) is equivalent to writing', marks: 1, options: ['&num', '*num', 'num', 'none of these'], ans: 2 },
          { n: 'xii', text: 'A structure placed within another structure is known as', marks: 1, options: ['nested structure', 'self-referential structure', 'parallel structure', 'pointer to structure'], ans: 0 },
          { n: 'xiii', text: 'From which standard stream does a C program read data?', marks: 1, options: ['stdin', 'stdout', 'stderr', 'all of these'], ans: 0 }
        ]},
        { name: 'Q1.B — Output of the codes (any five)', questions: [
          { n: 'i', text: '#define SQUARE(n) n * n\nmain(){ int j; j = 64 / SQUARE(4); printf("j = %d", j); } — find output', marks: 2 },
          { n: 'ii', text: 'int arr[]={1,2,3,4,5}; int *ptr=arr+4; for(i=0;i<5;i++) printf("%d ",*(ptr-i)); — find output', marks: 2 },
          { n: 'iii', text: 'int func(){ static int counter=5; counter++; return counter; } called 3 times — find output', marks: 2 },
          { n: 'iv', text: 'Nested function calls f1(2,4) with f2(a*b) returning a*a — find output', marks: 2 },
          { n: 'v', text: 'while(8){ printf("%d\\n", i++); if(i>10) break; } — find output', marks: 2 },
          { n: 'vi', text: 'int x=3,y,z; y=x=10; z=x<10; printf("x=%d y=%d z=%d",x,y,z); — find output', marks: 2 },
          { n: 'vii', text: 'k=(num>5?(num<=10?100:200):500) with num=30 — find output', marks: 2 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'What do you mean by associativity property of an operator? Differentiate between if-else if and switch statement. Write a program to check vowel/consonant using switch case.', marks: '2+3+5' },
          { text: 'Two numbers are entered through keyboard. Write a program to find the value of one number raised to the power of another. Differentiate between gets() and scanf().', marks: '5+5' },
          { text: 'What do you mean by scope and lifetime of a variable? Differentiate between formal and actual parameters. What is prototype declaration of a function?', marks: '5+3+2' },
          { text: 'Write a recursive function to get GCD of two numbers.', marks: 5 },
          { text: 'Write the advantages of using pointers. Explain dynamic memory allocation. How are arrays related to pointers?', marks: '4+2+4' },
          { text: 'Differentiate between structure and union. Write a program using structure to read and display roll, name and marks of 3 subjects of a student.', marks: '4+6' },
          { text: 'Distinguish between printf() and fprintf(). How does append mode differ from write mode? Write a program to copy the content of one file to another.', marks: '3+2+5' },
          { text: 'What is the difference between while loop and do-while loop? Explain with example. What is goto statement and why should it be avoided? How is a 2-D array represented in memory?', marks: '5+3+2' }
        ]}
      ]
    },
    {
      id: 'dec2017-ds', title: 'Data Structure (For CST)', subject: 'Data Structures', code: '336(S)',
      year: 'Dec 2017', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'If TOP=MAX-1, then the stack is', marks: 1, options: ['Empty', 'Full', 'Contains some data', 'None of these'], ans: 1 },
          { n: 'ii', text: 'If f(n)=5n³+4n²−8n+100, then f(n) =', marks: 1, options: ['O(1)', 'O(n)', 'O(n²)', 'O(n³)'], ans: 3 },
          { n: 'iii', text: 'Queue is a', marks: 1, options: ['Linear data structure', 'Non-linear data structure', 'Both a and b', 'None of the above'], ans: 0 },
          { n: 'iv', text: 'Which linked list does not store NULL in next field?', marks: 1, options: ['Singly linked list', 'Circular linked list', 'Doubly linked list', 'All of these'], ans: 1 },
          { n: 'v', text: 'Degree of a leaf node of a binary tree is', marks: 1, options: ['0', '1', '2', '3'], ans: 0 },
          { n: 'vi', text: 'Total number of nodes at the nth level of a binary tree can be given as', marks: 1, options: ['2ⁿ', '2n', '2ⁿ⁺¹', '2n+1'], ans: 0 },
          { n: 'vii', text: 'The memory use of an adjacency matrix is', marks: 1, options: ['O(n)', 'O(n²)', 'O(n³)', 'O(log n)'], ans: 1 },
          { n: 'viii', text: 'Preorder is nothing but', marks: 1, options: ['Depth first search', 'Breadth first search', 'Topological order', 'Linear order'], ans: 0 },
          { n: 'ix', text: 'The time complexity of binary search algorithm is', marks: 1, options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'], ans: 3 },
          { n: 'x', text: 'Queue is:', marks: 1, options: ['LIFO', 'FIFO', 'FILO', 'LILO'], ans: 1 },
          { n: 'xi', text: 'Disks piled up one above the other represents a', marks: 1, options: ['Stack', 'Queue', 'Linked list', 'Array'], ans: 0 },
          { n: 'xii', text: 'A linked list is a', marks: 1, options: ['Random access structure', 'Sequential access structure', 'Both', 'None of these'], ans: 1 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'What is an algorithm?', marks: 5 },
          { n: 'ii', text: 'What are the operations that can be performed on a stack?', marks: 5 },
          { n: 'iii', text: 'Write prefix form of the expression: (A+B*C)-(D/E)', marks: 5 },
          { n: 'iv', text: 'What are the disadvantages of linear queue?', marks: 5 },
          { n: 'v', text: 'Write the advantages of doubly linked list.', marks: 5 },
          { n: 'vi', text: 'What is the purpose for AVL trees?', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Draw the stack diagram for operations: Add A,B,C,D,E; Delete two letters; Add G,H etc. Differentiate array and stack.', marks: '3+4+3' },
          { text: 'Write an algorithm to delete an item from a queue. Write the advantages of circular queue over ordinary queue. Explain Deque and its types.', marks: '3+4+3' },
          { text: 'Write algorithms to perform on a linear singly linked list: (a) Append an item (b) Display the list. What are the disadvantages of linked list?', marks: '(4+3)+3' },
          { text: 'Create an AVL tree using: 16, 27, 9, 1, 12, 34, 28, 4, 25, 3. Define Binary Search Tree with an example.', marks: '6+4' },
          { text: 'Perform DFS and BFS on the given graph using appropriate data structure and write the traversal sequence. Take node 1 as start. How are graphs represented inside a computer\'s memory?', marks: '(4+4)+2' },
          { text: 'Sort the elements 77, 49, 25, 12, 9, 33, 56, 81 using selection sort showing the passes. Write an algorithm to implement insertion sort.', marks: '4+6' },
          { text: 'State the properties of heap data structure. Construct a max heap with: 12, 19, 13, 8, 16, 20, 6.', marks: '4+6' },
          { text: 'What is hashing? Explain how it helps in faster accessing of information. What is collision in hashing? Explain your method to handle it.', marks: '2+4+4' }
        ]}
      ]
    },
    {
      id: 'dec2017-coa', title: 'Computer Organisation & Architecture', subject: 'Computer Organisation & Architecture', code: '337(S)',
      year: 'Dec 2017', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'The three main components of a digital computer system are', marks: 1, options: ['Memory, IO, DMA', 'ALU, CPU, Memory', 'CU, ALU, Register', 'CPU, Memory, IO'], ans: 3 },
          { n: 'ii', text: 'The second generation of computer used', marks: 1, options: ['transistors', 'IC', 'vacuum tube', 'LSI'], ans: 0 },
          { n: 'iii', text: 'Processors of all computers must have', marks: 1, options: ['ALU', 'Primary storage', 'Control Unit', 'all of these'], ans: 3 },
          { n: 'iv', text: 'In which addressing mode is operand specified in the instruction itself?', marks: 1, options: ['Register mode', 'Immediate mode', 'Direct Address mode', 'Index Addressing mode'], ans: 1 },
          { n: 'v', text: 'The instruction LOAD is a', marks: 1, options: ['zero-address', 'one-address', 'two-address', 'three-address instruction'], ans: 1 },
          { n: 'vi', text: 'The number of fetch operations to execute an instruction in immediate mode is', marks: 1, options: ['0', '1', '2', 'none of these'], ans: 1 },
          { n: 'vii', text: 'The instruction 1111 111100001100 is a', marks: 1, options: ['direct memory reference', 'indirect memory reference', 'register reference', 'input output instruction'], ans: 2 },
          { n: 'viii', text: '01110000 represents', marks: 1, options: ['0', 'NaN', '+0', '−0'], ans: 2 },
          { n: 'ix', text: 'The largest floating point number that can be represented by 8 bit is', marks: 1, options: ['01111111', '11111111', '01101111', '01111110'], ans: 3 },
          { n: 'x', text: 'If n is number of bits in exponent, the bias number can be calculated as', marks: 1, options: ['2ⁿ', '2ⁿ⁺¹', '2ⁿ⁻¹', '2ⁿ⁻¹−1'], ans: 3 },
          { n: 'xi', text: 'In Booth\'s algorithm, if the multiplier has n bits then the multiplicand should have', marks: 1, options: ['1 bit', 'n bits', 'n+1 bits', '2n bits'], ans: 2 },
          { n: 'xii', text: 'k-way set associative means', marks: 1, options: ['k blocks are present in a set', 'k sets are present in a block', 'k sets are present in the cache', 'none of these'], ans: 0 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'What is a super computer?', marks: 5 },
          { n: 'ii', text: 'How does a computer differ from a calculator?', marks: 5 },
          { n: 'iii', text: 'What is bus?', marks: 5 },
          { n: 'iv', text: 'What do you mean by Effective Address?', marks: 5 },
          { n: 'v', text: 'What is Program Counter?', marks: 5 },
          { n: 'vi', text: 'What is IO processor?', marks: 5 },
          { n: 'vii', text: 'Write full form of RISC and CISC.', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Draw a block diagram of CPU and explain the function of each part. What are the functions of address bus, data bus and control bus?', marks: '5+5' },
          { text: 'What do you understand by Instruction Format? Write two address instruction code to execute X=(A+B)*(C+D). What is Accumulator?', marks: '5+2+3' },
          { text: 'What is biased exponent? Represent 0.1 in floating point representation using 8 bit. What are direct & indirect addresses?', marks: '2+5+3' },
          { text: 'Draw and explain the flowchart for Booth\'s Algorithm. Show the steps of multiplication performed by using Booth\'s algorithm of −6×7.', marks: '5+5' },
          { text: 'Write the algorithm of Restoring Division process. Show the restoring division steps of 12/3.', marks: '5+5' },
          { text: 'What is Cache memory? What is the advantage of cache direct mapping? If in a byte addressable system the main memory size is 32 GB, associative cache size is 32 KB and main memory block size is 1 KB, find the number of tag bits in the physical address.', marks: '2+2+6' },
          { text: 'Differentiate between hardwired control and micro programmed control. What is horizontal microprogramming? Explain the functions of control memory.', marks: '5+2+3' },
          { text: 'Explain Flynn\'s classification of computers. What is instruction pipeline? Explain it with the flowchart.', marks: '5+5' }
        ]}
      ]
    },
    /* ================= DEC 2018 ================= */
    {
      id: 'dec2018-c', title: 'C Programming', subject: 'C Programming', code: '332(S)',
      year: 'Dec 2018', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'C language has been developed by', marks: 1, options: ['Ken Thompson', 'Dennis Ritchie', 'Peter Norton', 'Martin Richards'], ans: 1 },
          { n: 'ii', text: 'The expression x=4+2%8 evaluates to', marks: 1, options: ['−6', '6', '4', '2'], ans: 3 },
          { n: 'iii', text: 'Pick the odd one out: (a) a=a+1 (b) a+=1 (c) a++ (d) a=+1', marks: 1, options: ['a=a+1', 'a+=1', 'a++', 'a=+1'], ans: 3 },
          { n: 'iv', text: 'Which operator produces the 1\'s complement of the given binary value?', marks: 1, options: ['logical AND', 'bitwise AND', 'logical OR', 'bitwise NOT'], ans: 3 },
          { n: 'v', text: 'A statement block consists of how many statements?', marks: 1, options: ['0', '1', 'n', 'none of the above'], ans: 2 },
          { n: 'vi', text: 'If an array is declared as int arr[5][5], how many elements can it hold?', marks: 1, options: ['5', '10', '25', '50'], ans: 2 },
          { n: 'vii', text: 'Which variable retains its value in-between function calls?', marks: 1, options: ['Auto', 'Static', 'Register', 'Extern'], ans: 1 },
          { n: 'viii', text: 'Array name is a', marks: 1, options: ['keyword', 'structure', 'union', 'pointer'], ans: 3 },
          { n: 'ix', text: 'The function malloc() is declared in which header file?', marks: 1, options: ['stdio.h', 'stdlib.h', 'conio.h', 'iostream.h'], ans: 1 },
          { n: 'x', text: 'Memory for the structure is allocated at the time of', marks: 1, options: ['structure definition', 'structure variable declaration', 'structure declaration', 'function declaration'], ans: 1 },
          { n: 'xi', text: 'The preprocessor directives must be preceded by which symbol?', marks: 1, options: ['*', '&', '!', '#'], ans: 3 }
        ]},
        { name: 'Q1.B — Output of the codes (any five)', questions: [
          { n: 'i', text: 'int i=1; for(;;){ printf("\\n%d",i++); if(i<=10) break; } — find output', marks: 2 },
          { n: 'ii', text: 'int prod(int x,int y){return(x*y);} main(){ int x=2,y=3; z=prod(x,prod(x,y)); printf("%d",z); } — find output', marks: 2 },
          { n: 'iii', text: 'int arr[]={1,2,3,4,5}; int *ptr=arr+4; for(i=4;i>=0;i--) printf("%d ",*(ptr-i)); — find output', marks: 2 },
          { n: 'iv', text: '#define cube(x) (x*x*x) j=cube(2+1); printf("%d",j); — find output', marks: 2 },
          { n: 'v', text: 'switch(i) with i=30 and only cases 1,2,3 plus default — find output', marks: 2 },
          { n: 'vi', text: 'int x=10,y=20; if(x==y); printf("%d %d",x,y); printf("\\nGood by"); — find output', marks: 2 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'What is the difference between i++ and ++i? Explain with proper example. Explain break and continue statement with an example.', marks: '5+5' },
          { text: 'Write a program to get the sum of digits of a number entered through keyboard. Write a program to print the pattern using nested loop:', marks: '5+5' },
          { text: 'Differentiate between a character and a string. Write a program to enter a string and check if it is palindrome or not without using string.h.', marks: '3+7' },
          { text: 'Differentiate between call by value and call by reference. Explain the concept of recursive function with an example.', marks: '5+5' },
          { text: 'Explain the difference between a null pointer and a void pointer. Differentiate between malloc() and calloc(). Write a program to illustrate accessing an array\'s elements using a pointer.', marks: '3+3+4' },
          { text: 'Differentiate between array within a structure and array of structure. Is it possible to create an array of structure? Explain with an example.', marks: '4+6' },
          { text: 'What is the significance of EOF? What are the common uses of rewind() and ftell() functions? What are the different modes by which a file can be opened? Describe each.', marks: '2+4+4' }
        ]}
      ]
    },
    {
      id: 'dec2018-ds', title: 'Data Structure (For CST)', subject: 'Data Structures', code: '336(S)',
      year: 'Dec 2018', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'Which data structure has fixed size?', marks: 1, options: ['Arrays', 'Linked lists', 'Trees', 'Graphs'], ans: 0 },
          { n: 'ii', text: 'Stack is:', marks: 1, options: ['LIFO', 'FIFO', 'FILO', 'LILO'], ans: 0 },
          { n: 'iii', text: 'The end at which an element gets removed from the queue is called', marks: 1, options: ['front', 'rear', 'top', 'bottom'], ans: 0 },
          { n: 'iv', text: 'Linked list is used to implement data structures like', marks: 1, options: ['stack', 'queue', 'Trees', 'All of these'], ans: 3 },
          { n: 'v', text: 'A binary tree of height h has at least', marks: 1, options: ['1 node', 'h nodes', '2h nodes', '2^h nodes'], ans: 1 },
          { n: 'vi', text: 'The diagonal of the adjacency matrix of a graph without self loop contains only', marks: 1, options: ['1', '−1', '0', 'none'], ans: 2 },
          { n: 'vii', text: 'When searching an array using linear search the value equals the first element — this is', marks: 1, options: ['Worst case', 'Average case', 'Best case', 'Amortized case'], ans: 2 },
          { n: 'viii', text: 'In which sorting, consecutive adjacent pairs of elements are compared with each other?', marks: 1, options: ['Bubble sort', 'Selection sort', 'Merge sort', 'Radix sort'], ans: 0 },
          { n: 'ix', text: 'The breadth first search algorithm for a connected graph requires', marks: 1, options: ['a stack', 'a queue', 'an array', 'none of the above'], ans: 1 },
          { n: 'x', text: 'In the worst case, a binary search tree will take how much time to search an element?', marks: 1, options: ['O(n)', 'O(log n)', 'O(n²)', 'O(n log n)'], ans: 0 },
          { n: 'xi', text: 'Which function places an element on the stack?', marks: 1, options: ['Pop()', 'Push()', 'Peek()', 'Peep()'], ans: 1 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'Define data structure.', marks: 5 },
          { n: 'ii', text: 'Write some applications of data structure.', marks: 5 },
          { n: 'iii', text: 'Write postfix form of the expression: (A+B*C)-(D/E)', marks: 5 },
          { n: 'iv', text: 'List the applications of a queue.', marks: 5 },
          { n: 'v', text: 'What are the advantages of a circular linked list?', marks: 5 },
          { n: 'vi', text: 'Explain the features of a good program.', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Explain Stack with push and pop algorithm. Write some applications of stack. Evaluate the postfix expression: 4 2 3 * 3 - 8 4 / + +', marks: '4+2+4' },
          { text: 'Write Insertion and Deletion algorithm of circular queue. Explain input and output restricted deque.', marks: '5+3+2' },
          { text: 'Write an algorithm for Recursive Binary Search and calculate average case time complexity of it.', marks: '8' },
          { text: 'Write algorithms to perform on a linear singly linked list: (a) add an item after a given node (b) count number of nodes.', marks: '5+5' },
          { text: 'Reconstruct a binary tree: In-order: D,G,B,A,H,E,I,C,F — Pre-order: A,B,D,G,C,E,H,I,F. Create an AVL tree using: 12,23,89,11,9,1,99,36,54,81.', marks: '5+5' },
          { text: 'Which sorting technique would you prefer and in which situation? Sort 77,49,25,12,9,33,56,81,13 using merge sort. What do you mean by internal and external sorting techniques?', marks: '4+3+3' },
          { text: 'Write an algorithm to implement selection sort. Find the minimum spanning tree of the given graph using Kruskal\'s algorithm.', marks: '5+5' }
        ]}
      ]
    },
    {
      id: 'dec2018-coa', title: 'Computer Organisation & Architecture', subject: 'Computer Organisation & Architecture', code: '337(S)',
      year: 'Dec 2018', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'A typical modern computer uses', marks: 1, options: ['LSI chip', 'VLSI chip', 'valves', 'vacuum tube'], ans: 1 },
          { n: 'ii', text: 'A subtractor is not usually present in a computer because', marks: 1, options: ['it is expensive', 'it is not possible to design it', 'the adder will take care of subtraction', 'none of the above'], ans: 2 },
          { n: 'iii', text: 'The instruction 0101 111100001100 is a', marks: 1, options: ['direct memory reference', 'indirect memory reference', 'register reference', 'input output instruction'], ans: 2 },
          { n: 'iv', text: 'In auto increment addressing mode, the value of the register is incremented by 1', marks: 1, options: ['before execution', 'after execution', 'during execution', 'not in the list'], ans: 1 },
          { n: 'v', text: 'If we want an addition/subtraction circuit to do subtraction, the initial value of carry in should be', marks: 1, options: ['−1', '0', '1', '2'], ans: 2 },
          { n: 'vi', text: 'Virtual memory is', marks: 1, options: ['primary memory', 'secondary memory', 'both a & b', 'none of these'], ans: 1 },
          { n: 'vii', text: 'Direct mapping is', marks: 1, options: ['one to one mapping', 'many to many mapping', 'many to one mapping', 'all of these'], ans: 2 },
          { n: 'viii', text: 'In associative mapping technique, number of comparators required is', marks: 1, options: ['1', '2', 'equal to number of blocks in main memory', 'equal to number of lines in cache memory'], ans: 3 },
          { n: 'ix', text: 'In which addressing mode is operand specified in the instruction itself?', marks: 1, options: ['Register mode', 'Immediate mode', 'Direct Address mode', 'Index Addressing mode'], ans: 1 },
          { n: 'x', text: 'In Booth\'s algorithm, if the multiplier has n bits then the multiplicand should have', marks: 1, options: ['1 bit', 'n bits', 'n+1 bits', '2n bits'], ans: 2 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'Write the IEEE format for single precision number.', marks: 5 },
          { n: 'ii', text: 'Why is biased exponent used in computation?', marks: 5 },
          { n: 'iii', text: 'What is Program Counter?', marks: 5 },
          { n: 'iv', text: 'What is L2 cache?', marks: 5 },
          { n: 'v', text: 'What is Opcode?', marks: 5 },
          { n: 'vi', text: 'What is the minimization of pipeline?', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Draw the block diagram of Von Neumann computer architecture and explain the function of each part. Write short note on ALU.', marks: '6+4' },
          { text: 'What is a one address instruction? Write one address instruction code to execute X=(A+B)*(C+D).', marks: '3+7' },
          { text: 'What is addressing mode? Explain the different addressing modes. Convert and represent the decimal number 0.5624 in floating point representation using 8 bits.', marks: '2+4+4' },
          { text: 'Draw the Addition-Subtraction unit block diagram. Divide Q=11010 (dividend) by M=110 (divisor) using restoring division method.', marks: '4+6' },
          { text: 'Show the steps of multiplication performed by using Booth\'s algorithm of 1011×10011.', marks: 10 },
          { text: 'What is hit ratio? If hits = 10 and misses = 4 then find the hit ratio? "Hit ratio is better in set-associative mapping than in direct mapping of cache" — is it correct? Explain.', marks: '2+3+5' },
          { text: 'Write a short note on RISC pipeline. Write a short note on Vector processing.', marks: '5+5' }
        ]}
      ]
    },
    /* ================= DEC 2019 ================= */
    {
      id: 'dec2019-c', title: 'C Programming', subject: 'C Programming', code: '332(S)',
      year: 'Dec 2019', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'A C variable name cannot start with', marks: 1, options: ['an alphabet', 'a number', 'a special symbol', 'both b and c'], ans: 3 },
          { n: 'ii', text: 'strcat() is defined in which header file?', marks: 1, options: ['ctype.h', 'stdio.h', 'string.h', 'math.h'], ans: 2 },
          { n: 'iii', text: 'The function that is invoked is known as', marks: 1, options: ['calling function', 'caller function', 'called function', 'invoking function'], ans: 2 },
          { n: 'iv', text: 'The default storage class of global variable is', marks: 1, options: ['auto', 'static', 'register', 'extern'], ans: 3 },
          { n: 'v', text: '&num means', marks: 1, options: ['address of num', 'value of num', 'num is a pointer', 'either a or b'], ans: 0 },
          { n: 'vi', text: 'A data structure that can store related information of different data types together is', marks: 1, options: ['array', 'string', 'structure', 'all of these'], ans: 2 },
          { n: 'vii', text: 'A structure member variable is generally accessed using the', marks: 1, options: ['address operator', 'dot operator', 'comma operator', 'ternary operator'], ans: 1 },
          { n: 'viii', text: 'A structure can be placed within another structure is known as', marks: 1, options: ['nested structure', 'self-referential structure', 'parallel structure', 'pointer to structure'], ans: 0 },
          { n: 'ix', text: 'On 32 bit system, an integer variable is allocated', marks: 1, options: ['1 byte', '2 byte', '4 byte', '8 byte'], ans: 2 },
          { n: 'x', text: 'Which variable retains its value in-between function calls?', marks: 1, options: ['auto', 'static', 'register', 'extern'], ans: 1 },
          { n: 'xi', text: 'C programs are converted into machine language with the help of', marks: 1, options: ['An interpreter', 'A compiler', 'An operating system', 'none of the above'], ans: 1 }
        ]},
        { name: 'Q1.B — Output of the codes (any five)', questions: [
          { n: 'i', text: 'int x=10,y=20,z=5,i; i=x<y<z; printf("%d",i); — find output', marks: 2 },
          { n: 'ii', text: 'goto xyz loop printing hello — find output', marks: 2 },
          { n: 'iii', text: '#define SQUARE(n) (n)*(n) j=64/SQUARE(4); printf("j=%d",j); — find output', marks: 2 },
          { n: 'iv', text: 'int x=3; int *p=&x; printf("%d %d", x, ++*p); — find output', marks: 2 },
          { n: 'v', text: 'Recursive func: if(a>1) return(func(--a)+10); else return(0); with a=2 — find output', marks: 2 },
          { n: 'vi', text: 'x=x/y; x%=y; division/modulo with x=17,y=5 style — find output', marks: 2 },
          { n: 'vii', text: 'int i=1,j=0,k=0,m; m=i++ && j++ || k++; printf(...); — find output', marks: 2 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Differentiate between if-else if ladder and switch statement. Write a program to find vowel using switch.', marks: '5+5' },
          { text: 'What are nested loop and infinite loop? Write a program to find power of a number using loop.', marks: '4+6' },
          { text: 'Differentiate between gets() and scanf(). Write a program to copy a string to another string without using string.h.', marks: '4+6' },
          { text: 'What do you mean by storage class? Explain each storage class supported in C with features.', marks: '6+4' },
          { text: 'Differentiate between function declaration and function definition. Write a function isPrime() that returns 1 if argument is prime else 0.', marks: '4+6' },
          { text: 'Write a program to input and print array elements using pointer. Can we assign a pointer variable to another pointer? Justify with example. How is an array passed to a function?', marks: '5+2+3' },
          { text: 'Differentiate between a structure and an array. Is it possible to create an array of structure? Explain with an example.', marks: '4+6' },
          { text: 'What is preprocessor directive? Distinguish between printf() and fprintf(). What do you mean by sequential and random access to a file?', marks: '3+3+4' }
        ]}
      ]
    },
    {
      id: 'dec2019-ds', title: 'Data Structure (For CST)', subject: 'Data Structures', code: '336(S)',
      year: 'Dec 2019', fullMarks: 70, time: '3 hours',
      instructions: 'Question 1 is compulsory (answer any ten of the following, 2 marks each). Answer the rest as directed.',
      groups: [
        { name: 'Q1 — Short answers (any ten) — 2 marks each', questions: [
          { n: 'i', text: 'What is data structure?', marks: 2 },
          { n: 'ii', text: 'List out the areas in which data structures are applied extensively.', marks: 2 },
          { n: 'iii', text: 'What is de-queue?', marks: 2 },
          { n: 'iv', text: 'What is the data structure used to perform recursion and why?', marks: 2 },
          { n: 'v', text: 'Convert ((A + B) * C - (D - E) % (F + G)) to equivalent Prefix and Postfix notations.', marks: 2 },
          { n: 'vi', text: 'How many null branches are there in a binary tree with 20 nodes?', marks: 2 },
          { n: 'vii', text: 'What are the methods available in storing sequential files?', marks: 2 },
          { n: 'viii', text: 'Explain the concept of binary search tree.', marks: 2 },
          { n: 'ix', text: 'Discuss the advantages of an AVL tree.', marks: 2 },
          { n: 'x', text: 'Why large value of M (possible branches of each node) needed in a B-tree?', marks: 2 },
          { n: 'xi', text: 'B-trees of order 2 are full binary trees. Justify.', marks: 2 },
          { n: 'xii', text: 'What is a priority queue?', marks: 2 },
          { n: 'xiii', text: 'How circular queue is better than ordinary queue?', marks: 2 },
          { n: 'xiv', text: 'Differentiate between an array and a stack.', marks: 2 },
          { n: 'xv', text: 'What are the advantages of link list over array?', marks: 2 },
          { n: 'xvi', text: 'What is sparse matrix?', marks: 2 }
        ]},
        { name: 'Long questions', questions: [
          { text: 'The Ackermann function: A(m,n) = n+1 if m=0; A(m−1,1) if m≠0 but n=0; A(m−1, A(m,n−1)) if m≠0 and n≠0. (a) What will be the value of A(1,4)? (b) Represent the sparse matrix using link list. (c) Explain overflow and underflow. Write a program to implement a stack that stores character data.', marks: '4+3+3' },
          { text: 'Differentiate between an iterative function and recursive function. Which will be preferred in which circumstances? What are the different types of recursion? Explain with example. Write a routine to reverse a string using recursion.', marks: '4+3+3' },
          { text: 'Construct a binary tree where In-order: D,G,B,H,E,A,F,I,C and Pre-order: A,B,D,G,E,H,C,F,I. Construct an AVL tree with input: 10,20,30,25,27,7,4,23,26,21.', marks: '6+4' },
          { text: 'Advantages of threaded binary tree? Ways of representing binary trees in memory — which do you prefer? Convert prefix expression −/ab*+bcd into infix and draw the expression tree.', marks: '3+3+4' },
          { text: 'Write an algorithm to insert a node in an AVL tree. Prove that the maximum number of nodes in a binary tree of height k is 2^(k+1)−1. Construct an order 5 B-tree with input: 17, 10, 2, 11, 4, 5, 8, 13, 5, 10, 5, 19, 9, 18, 24, 3, 12, 14, 20, 21, 16, 40.', marks: '4+3+3' },
          { text: 'What do you understand by a hash function? How is a hash table better than a direct access table (array)? What is collision? Explain the various techniques to resolve a collision. Which technique is best and why?', marks: '2+2+2+4' },
          { text: 'Write a routine to implement the queue (insertion and deletion) using linked list. Write an algorithm to reverse a linked list.', marks: '5+5' },
          { text: 'Sort the elements 11,49,25,12,9,33,56,81 using (a) Min Heap sort (b) Merge sort (c) Radix sort algorithms. Compare External and Internal sort. Compare Merge sort and Quick sort with suitable example.', marks: '6+2+2' },
          { text: 'Compare BFS and DFS.', marks: 4 }
        ]}
      ]
    },
    {
      id: 'dec2019-coa', title: 'Computer Organisation & Architecture', subject: 'Computer Organisation & Architecture', code: '337(S)',
      year: 'Dec 2019', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory (loose script, 45 min). Answer any five from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'Which of the following comment about the IR is true?', marks: 1, options: ['It is used to count the number of instructions', 'It is a cell in ROM', 'During execution of the current instruction, its content changes', 'Opcode fetched from memory stored in IR'], ans: 2 },
          { n: 'ii', text: 'The speed imbalance between memory access & CPU operation can be reduced by', marks: 1, options: ['Cache memory', 'memory interleaving', 'reducing memory size', 'virtual memory'], ans: 0 },
          { n: 'iii', text: 'The sequence of events during a typical fetch operation is', marks: 1, options: ['PC→MDR→Memory→IR', 'PC→MAR→Memory→MDR→IR', 'PC→Memory→IR', 'MAR→MDR→IR'], ans: 1 },
          { n: 'iv', text: 'Negative numbers can be represented in', marks: 1, options: ['Sign-magnitude form', '1\'s complement form', '2\'s complement form', 'all of the above'], ans: 3 },
          { n: 'v', text: 'The instruction ADD is __ address instruction.', marks: 1, options: ['0', '1', '2', '3'], ans: 1 },
          { n: 'vi', text: 'The exponent of a floating point number is represented in excess-N code so that', marks: 1, options: ['the dynamic range is large', 'the precision is high', 'the smallest number is represented by all zeroes', 'overflow is avoided'], ans: 2 },
          { n: 'vii', text: 'If negative numbers are stored in 2\'s complement form, the range in 8 bits is', marks: 1, options: ['−128 to +128', '−128 to +127', '−127 to +128', '−127 to +127'], ans: 1 },
          { n: 'viii', text: 'The three main components of a digital computer system are', marks: 1, options: ['Memory, IO, DMA', 'ALU, CPU, Memory', 'CPU, Memory, IO', 'Control Unit, ALU, Register'], ans: 2 },
          { n: 'ix', text: 'The cost of storing a bit is minimum in', marks: 1, options: ['Cache memory', 'Register', 'RAM', 'Hard disk'], ans: 3 },
          { n: 'x', text: 'Which statement is true?', marks: 1, options: ['ROM is a read/write memory', 'PC points to the last instruction that was executed', 'Stack works on the principle of FIFO', 'RAM is a Read/Write memory'], ans: 3 },
          { n: 'xi', text: 'Tera is 2 to the power of', marks: 1, options: ['9', '20', '30', '40'], ans: 2 },
          { n: 'xii', text: 'In immediate addressing the operand is placed', marks: 1, options: ['in the CPU register', 'after OP code in the instruction', 'in memory', 'in stack'], ans: 1 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'What is write through policy?', marks: 5 },
          { n: 'ii', text: 'What is supercomputer?', marks: 5 },
          { n: 'iii', text: 'What is TLB?', marks: 5 },
          { n: 'iv', text: 'What do you mean by vectored interrupt?', marks: 5 },
          { n: 'v', text: 'What is the function of IO processor?', marks: 5 },
          { n: 'vi', text: 'What do you mean by Loop Buffer?', marks: 5 },
          { n: 'vii', text: 'What do you mean by Replacement Algorithm?', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Describe with examples: direct, indirect, indexed, base and implied addressing modes. Describe Booth\'s algorithm with suitable architectural diagram.', marks: '5+5' },
          { text: 'Explain how priority of interrupt will be implemented? Write the flowchart of both restoring and non-restoring division of integer numbers. Write down the features of RISC architecture.', marks: '4+3+3' },
          { text: 'Explain different types of mapping technique used in cache memory. How hit ratio depends on different types of mapping.', marks: '5+5' },
          { text: 'Explain the representation of floating point number in computer. Describe the IEEE format also. What is NaN in floating point number representation? Give example.', marks: '4+3+3' },
          { text: 'Explain the difference between Hardwired Control and Micro-programmed control. Explain the organization of control memory in Micro-programmed control with diagram.', marks: '5+5' },
          { text: 'Describe DMA mode of data transfer in details with suitable diagram. RISC architecture is more suitable for pipeline implementation — explain.', marks: '5+5' },
          { text: 'Discuss Flynn\'s classification in details. Explain instruction pipeline with suitable example and diagram.', marks: '5+5' },
          { text: 'Write short notes on (any two): a) Generations of computer b) Space time diagram c) Array processor d) Virtual memory', marks: '5+5' }
        ]}
      ]
    },
    /* ================= MARCH 2021 ================= */
    {
      id: 'mar2021-c', title: 'C Programming', subject: 'C Programming', code: '332(S)',
      year: 'Mar 2021', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory. Answer any five questions from the rest.',
      groups: [
        { name: 'Q1.A — Output codes (any five)', questions: [
          { n: 'i', text: '#define SQUARE(n) n*n; j=64/SQUARE(4); printf("j =%d",j); — output', marks: 2 },
          { n: 'ii', text: 'arr[]={1,2,3,4,5}; ptr=arr+4; for(i=0;i<5;i++) printf("%d ",*(ptr-i)); — output', marks: 2 },
          { n: 'iii', text: 'func with static counter=5 called thrice — output', marks: 2 },
          { n: 'iv', text: 'f1(2,4) → f2(a*b) → return a*a chain — output', marks: 2 },
          { n: 'v', text: 'while(8){ printf("%d\\n",i++); if(i>10) break; } — output', marks: 2 },
          { n: 'vi', text: 'int x=3,y,z; y=x=10; z=x<10; printf — output', marks: 2 },
          { n: 'vii', text: 'k = (num>5 ? (num<=10 ? 100 : 200) : 500), num=30 — output', marks: 2 }
        ]},
        { name: 'Q1.B — MCQ (any ten)', questions: [
          { n: 'i', text: 'If arr[]={1,2,5,7,9}; sizeof(arr[3]) =', marks: 1, options: ['1', '2', '3', '4'], ans: 3 },
          { n: 'ii', text: 'ASCII code for a — z ranges from', marks: 1, options: ['0—26', '35—81', '97—123', 'none'], ans: 2 },
          { n: 'iii', text: 'How can we concatenate three strings s1,s2,s3?', marks: 1, options: ['strcat(s1,s2,s3)', 'strcat(s1,strcat(s2,s3))', 'strcpy(s1,s2,s3)', 'strcpy(s1,strcpy(s2,s3))'], ans: 1 },
          { n: 'iv', text: 'A string is terminated by a', marks: 1, options: ['\\0', '\\n', '0', '\\'], ans: 0 },
          { n: 'v', text: 'The default storage class of a local variable is', marks: 1, options: ['auto', 'static', 'register', 'extern'], ans: 0 },
          { n: 'vi', text: '*(&num) is equivalent to', marks: 1, options: ['&num', '*num', 'num', 'none'], ans: 2 },
          { n: 'vii', text: 'A structure inside another structure is', marks: 1, options: ['nested structure', 'self-referential', 'parallel', 'pointer to structure'], ans: 0 },
          { n: 'viii', text: 'From which standard stream does C read data?', marks: 1, options: ['stdin', 'stdout', 'stderr', 'all'], ans: 0 },
          { n: 'ix', text: 'C is a', marks: 1, options: ['Middle level language', 'High level language', 'Low level language', 'none'], ans: 0 },
          { n: 'x', text: 'If a is int, a=5/2 returns', marks: 1, options: ['2.5', '3', '2', '0'], ans: 2 },
          { n: 'xi', text: 'break statement is used to exit from', marks: 1, options: ['an if statement', 'a for loop', 'a program', 'main()'], ans: 1 },
          { n: 'xii', text: 'do-while executes the statements', marks: 1, options: ['only once', 'at least once', 'more than once', 'none'], ans: 1 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Distinguish between structure and union. Write a program to insert n students data in a structure array named Student (roll, name, marks of three subjects) and display all data and average marks in tabular format.', marks: '4+6' },
          { text: 'What do you mean by parameter passing in C? Explain different types of parameter passing with suitable examples.', marks: '3+7' },
          { text: 'What are the advantages of switch-case over nested if-else? Write a program to express any multiword string into abbreviated form separated by a dot (SWAPAN KUMAR SEN → S.K.S.).', marks: '4+6' },
          { text: 'Create a two dimensional integer array with random integers. Find greatest and smallest integers and their locations.', marks: 10 },
          { text: 'What do you mean by pointer to a function? Give an example. What are the different kinds of modes available in C to open a file?', marks: '6+4' },
          { text: 'Write a program to create three files "NUMBER", "EVEN" and "ODD" — put integers into NUMBER, then split even numbers to EVEN and odd to ODD.', marks: 10 },
          { text: 'Write at least three differences between entry controlled and exit controlled loop structure. Write a C program to find all prime numbers in a given range.', marks: '4+6' },
          { text: 'Write a program to find the sum of the series 1+(1+2)+(1+2+3)+... up to n terms. Why should we avoid goto statement?', marks: '6+4' },
          { text: 'What do you mean by pointer in C? Advantages of pointer over memory variable? Write a program to access elements of a one dimensional array using pointer.', marks: '2+3+5' },
          { text: 'Write C programs to implement (i) strcpy() (ii) strlen() library function yourself. What do you mean by null character? Describe its uses in string manipulation.', marks: '6+4' }
        ]}
      ]
    },
    {
      id: 'mar2021-ds', title: 'Data Structure (For CST)', subject: 'Data Structures', code: '336(S)',
      year: 'Mar 2021', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory. Answer any five questions from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'The memory use of an adjacency matrix is', marks: 1, options: ['O(n)', 'O(n²)', 'O(n³)', 'O(log n)'], ans: 1 },
          { n: 'ii', text: 'Preorder is nothing but', marks: 1, options: ['Depth first search', 'Breadth first search', 'Topological order', 'Linear order'], ans: 0 },
          { n: 'iii', text: 'Time complexity of binary search is', marks: 1, options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'], ans: 3 },
          { n: 'iv', text: 'Queue is:', marks: 1, options: ['LIFO', 'FIFO', 'FILO', 'LILO'], ans: 1 },
          { n: 'v', text: 'Disks piled up one above the other represents a', marks: 1, options: ['Stack', 'Queue', 'Linked list', 'Array'], ans: 0 },
          { n: 'vi', text: 'A linked list is a', marks: 1, options: ['Random access structure', 'Sequential access structure', 'Both', 'None'], ans: 1 },
          { n: 'vii', text: 'If TOP=MAX-1, then the stack is', marks: 1, options: ['Empty', 'Full', 'Contains data', 'None'], ans: 1 },
          { n: 'viii', text: 'f(n)=5n³+4n²−8n+100 → f(n) =', marks: 1, options: ['O(1)', 'O(n)', 'O(n²)', 'O(n³)'], ans: 3 },
          { n: 'ix', text: 'Queue is a', marks: 1, options: ['Linear data structure', 'Non-linear', 'Both', 'None'], ans: 0 },
          { n: 'x', text: 'Which linked list does not store NULL in next field?', marks: 1, options: ['Singly', 'Circular', 'Doubly', 'All'], ans: 1 },
          { n: 'xi', text: 'Degree of a leaf node of a binary tree is', marks: 1, options: ['0', '1', '2', '3'], ans: 0 },
          { n: 'xii', text: 'Total number of nodes at nth level of a binary tree', marks: 1, options: ['2ⁿ', '2n', '2ⁿ⁺¹', '2n+1'], ans: 0 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'What are the disadvantages of linear queue?', marks: 5 },
          { n: 'ii', text: 'Write the advantages of doubly linked list.', marks: 5 },
          { n: 'iii', text: 'What is the purpose for AVL trees?', marks: 5 },
          { n: 'iv', text: 'What is an algorithm?', marks: 5 },
          { n: 'v', text: 'What are the operations that can be performed on a stack?', marks: 5 },
          { n: 'vi', text: 'Write prefix form of the expression: (A+B*C)-(D/E)', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Write algorithms to perform on a linear singly linked list: (a) add an item after a given node (b) count number of nodes.', marks: '5+5' },
          { text: 'Reconstruct a binary tree: In-order D,G,B,A,H,E,I,C,F — Pre-order A,B,D,G,C,E,H,I,F. Create an AVL tree using: 12,23,89,11,9,1,99,36,54,81.', marks: '5+5' },
          { text: 'Which sorting technique would you prefer and in which situation? Sort 77,49,25,12,9,33,56,81,13 using merge sort. What do you mean by internal and external sorting techniques?', marks: '4+3+3' },
          { text: 'Write an algorithm to implement selection sort. Find the MST of the given graph using Kruskal\'s algorithm.', marks: '5+5' },
          { text: 'Explain Stack with push and pop algorithm. Write some applications of stack data structure. Evaluate the postfix expression: 4 2 3 * 3 - 8 4 / + +', marks: '4+2+4' },
          { text: 'Write Insertion and Deletion algorithm of circular queue. Explain input and output restricted deque.', marks: '5+3+2' },
          { text: 'Write an algorithm for Recursive Binary Search and calculate average case time complexity of it.', marks: 8 }
        ]}
      ]
    },
    {
      id: 'mar2021-coa', title: 'Computer Organisation & Architecture', subject: 'Computer Organisation & Architecture', code: '337(S)',
      year: 'Mar 2021', fullMarks: 70, time: '3 hours',
      instructions: 'Q1 compulsory. Answer any five questions from the rest.',
      groups: [
        { name: 'Q1.A — MCQ (any ten)', questions: [
          { n: 'i', text: 'The instruction 1111 111100001100 is a', marks: 1, options: ['direct memory reference', 'indirect memory reference', 'register reference', 'input output instruction'], ans: 2 },
          { n: 'ii', text: '01110000 represents', marks: 1, options: ['0', 'NaN', '+0', '−0'], ans: 2 },
          { n: 'iii', text: 'The largest floating point number representable by 8 bit', marks: 1, options: ['01111111', '11111111', '01101111', '01111110'], ans: 3 },
          { n: 'iv', text: 'Bias number = (n bits in exponent)', marks: 1, options: ['2ⁿ', '2ⁿ⁺¹', '2ⁿ⁻¹', '2ⁿ⁻¹−1'], ans: 3 },
          { n: 'v', text: 'In Booth\'s algorithm, multiplicand bits for n-bit multiplier =', marks: 1, options: ['1', 'n', 'n+1', '2n'], ans: 2 },
          { n: 'vi', text: 'k-way set associative means', marks: 1, options: ['k blocks per set', 'k sets per block', 'k sets in cache', 'none'], ans: 0 },
          { n: 'vii', text: 'The three main components of a digital computer system are', marks: 1, options: ['Memory, IO, DMA', 'ALU, CPU, Memory', 'CPU, Memory, IO', 'CU, ALU, Register'], ans: 2 },
          { n: 'viii', text: 'The second generation of computer used', marks: 1, options: ['transistors', 'IC', 'vacuum tube', 'LSI'], ans: 0 },
          { n: 'ix', text: 'Processors of all computers must have', marks: 1, options: ['ALU', 'Primary storage', 'Control Unit', 'all of these'], ans: 3 },
          { n: 'x', text: 'Operand specified in the instruction itself — addressing mode', marks: 1, options: ['Register', 'Immediate', 'Direct', 'Index'], ans: 1 },
          { n: 'xi', text: 'LOAD instruction is a', marks: 1, options: ['zero-address', 'one-address', 'two-address', 'three-address'], ans: 1 },
          { n: 'xii', text: 'Fetch operations in immediate mode =', marks: 1, options: ['0', '1', '2', 'none'], ans: 1 }
        ]},
        { name: 'Q1.B — Short answers (any five)', questions: [
          { n: 'i', text: 'What is Program Counter?', marks: 5 },
          { n: 'ii', text: 'What is IO processor?', marks: 5 },
          { n: 'iii', text: 'Write full form of RISC and CISC.', marks: 5 },
          { n: 'iv', text: 'What is a super computer?', marks: 5 },
          { n: 'v', text: 'How does a computer differ from a calculator?', marks: 5 },
          { n: 'vi', text: 'What is bus?', marks: 5 },
          { n: 'vii', text: 'What do you mean by Effective Address?', marks: 5 }
        ]},
        { name: 'Answer any five from the rest', questions: [
          { text: 'Write short notes (any two): a) IO processor b) Vector Processing c) Memory Interleaving d) Loop Buffer', marks: '5+5' },
          { text: 'Explain different types of mapping technique used in cache memory. Differentiate virtual memory and cache memory.', marks: '5+5' },
          { text: 'What do you mean by pipeline hazards/conflicts? Discuss the different types of hazards and possible solutions.', marks: 10 },
          { text: 'Major characteristics of RISC architecture? What do you mean by speedup ratio? Why theoretical maximum speedup cannot be obtained in reality?', marks: '5+2+3' },
          { text: 'Differentiate programmed IO and Interrupt briefly. Describe DMA mode of data transfer in details with suitable diagram.', marks: '4+6' },
          { text: 'Describe with examples: register, indirect, indexed, base and immediate addressing modes.', marks: 10 },
          { text: 'Describe Booth\'s algorithm with suitable block diagram and flowchart. Show the steps of multiplication performed by using Booth\'s algorithm of 7×(−5).', marks: '6+4' },
          { text: 'Explain the difference between Hardwired Control and Microprogrammed control. What do you mean by horizontal and vertical microprogramming? Compare these two ways.', marks: '5+5' }
        ]}
      ]
    },
    /* ================= JUNE 2022 ================= */
    {
      id: 'jun2022-algo', title: 'Algorithms', subject: 'Algorithms', code: '307/5(N)',
      year: 'Jun 2022', fullMarks: 60, time: '3 hours',
      instructions: 'Answer questions from Group-A, B & C as directed.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten)', questions: [
          { n: 'i', text: 'Which of the following is asymptotically smallest?', marks: 1, options: ['n', 'log n', 'n log n', '2ⁿ'], ans: 1 },
          { n: 'ii', text: 'Which following statement is true?', marks: 1, options: ['All graphs are trees', 'All trees are graphs', 'Some trees are graphs', 'No tree is a graph'], ans: 1 },
          { n: 'iii', text: 'Which of the following sorting algorithms is the fastest?', marks: 1, options: ['Merge sort', 'Quick sort', 'Insertion sort', 'Shell sort'], ans: 1 },
          { n: 'iv', text: 'arr={1,2,4,3} sorted with bubble sort — how many iterations?', marks: 1, options: ['4', '2', '1', '0'], ans: 0 },
          { n: 'v', text: 'Choose the incorrect statement about merge sort', marks: 1, options: ['comparison based sort', 'an adaptive algorithm', 'not an in-place algorithm', 'a stable algorithm'], ans: 1 },
          { n: 'vi', text: 'What is a randomized QuickSort?', marks: 1, options: ['leftmost element pivot', 'rightmost element pivot', 'any element as pivot', 'a random number generated used as pivot'], ans: 3 },
          { n: 'vii', text: 'Which algorithm implementation is similar to insertion sort?', marks: 1, options: ['Binary heap', 'Quick sort', 'Merge sort', 'Radix sort'], ans: 0 },
          { n: 'viii', text: 'Which is true about Prim\'s algorithm?', marks: 1, options: ['initialises with a vertex', 'initialises with an edge', 'initialises with vertex having smallest edge', 'initialises with a forest'], ans: 0 },
          { n: 'ix', text: 'arr={45,77,89,90,94,99,100}, key=99 — mid values in first and second levels of recursion?', marks: 1, options: ['90 and 99', '90 and 94', '89 and 99', '89 and 94'], ans: 3 },
          { n: 'x', text: 'What is a Rabin and Karp Algorithm?', marks: 1, options: ['String Matching Algorithm', 'Shortest Path Algorithm', 'Minimum spanning tree Algorithm', 'Approximation Algorithm'], ans: 0 },
          { n: 'xi', text: 'Worst case time complexity of Prim\'s algorithm with adjacency matrix?', marks: 1, options: ['O(log V)', 'O(V²)', 'O(E²)', 'O(V log E)'], ans: 1 },
          { n: 'xii', text: 'Floyd Warshall Algorithm time complexity?', marks: 1, options: ['O(V×V)', 'O(V×V×V)', 'O(E×V)', 'O(E×E)'], ans: 1 }
        ]},
        { name: 'Group A — Q2 Fill in the blanks (any ten)', questions: [
          { n: 'i', text: 'Running time complexity of heap sort is ______.', marks: 1 },
          { n: 'ii', text: 'LIFO scheme is used in ______ data structure.', marks: 1 },
          { n: 'iii', text: 'An algorithm is a ______ to solve a problem.', marks: 1 },
          { n: 'iv', text: 'Element of queue will be deleted from ______.', marks: 1 },
          { n: 'v', text: 'Worst case for linear search is ______.', marks: 1 },
          { n: 'vi', text: 'Each node in a binary tree has at most ______ child nodes.', marks: 1 },
          { n: 'vii', text: 'O-notation provides an asymptotic ______ bound.', marks: 1 },
          { n: 'viii', text: 'Deletion in heap requires ______ number of arrays.', marks: 1 },
          { n: 'ix', text: 'Time complexity of insertion sort is ______.', marks: 1 },
          { n: 'x', text: 'The process where two rotations are required to balance a tree is called ______.', marks: 1 },
          { n: 'xi', text: 'Big O notation derives the ______ case.', marks: 1 },
          { n: 'xii', text: '______ notation gives the lower bound of the function f(n).', marks: 1 },
          { n: 'xiii', text: 'Balance factor of AVL tree is ______.', marks: 1 },
          { n: 'xiv', text: '______ is the formula used in Euclid\'s algorithm for finding the GCD of two numbers.', marks: 1 }
        ]},
        { name: 'Group A — Q3 Answer (any ten)', questions: [
          { n: 'i', text: 'Write one difference between path and cycle.', marks: 1 },
          { n: 'ii', text: 'Define insertion sort.', marks: 1 },
          { n: 'iii', text: 'What is another name of height balanced binary search tree?', marks: 1 },
          { n: 'iv', text: 'What is the Greedy method?', marks: 1 },
          { n: 'v', text: 'Mention the various types of searching techniques in C.', marks: 1 },
          { n: 'vi', text: 'What is Linear Time Sorting?', marks: 1 },
          { n: 'vii', text: 'What is Collision?', marks: 1 },
          { n: 'viii', text: 'What is advantage of linked list representation of binary trees over arrays?', marks: 1 },
          { n: 'ix', text: 'What is cut vertex?', marks: 1 },
          { n: 'x', text: 'What is direct addressing?', marks: 1 },
          { n: 'xi', text: 'What is data abstraction?', marks: 1 },
          { n: 'xii', text: 'What is sink in a graph?', marks: 1 },
          { n: 'xiii', text: 'Define in-degree of a graph.', marks: 1 },
          { n: 'xiv', text: 'What is pivot in Quick Sort?', marks: 1 }
        ]},
        { name: 'Group B — Q4 (any six)', questions: [
          { text: 'Which is the best searching algorithm and why?', marks: 2 },
          { text: 'Describe best case time complexity.', marks: 2 },
          { text: 'Define Big Theta Notation.', marks: 2 },
          { text: 'What do you mean by sorting?', marks: 2 },
          { text: 'Define Dynamic Programming algorithm.', marks: 2 },
          { text: 'Why a sorting technique is called stable?', marks: 2 },
          { text: 'Which one is more efficient — Insertion Sort or Merge Sort?', marks: 2 },
          { text: 'Write the advantages of height balancing.', marks: 2 },
          { text: 'What is Omega Notation & give example?', marks: 2 },
          { text: 'What is inorder traversal in BST?', marks: 2 },
          { text: 'Describe spanning tree with an example.', marks: 2 },
          { text: 'What do you mean by space complexity?', marks: 2 }
        ]},
        { name: 'Group C — Q5–Q7 (any one from each, 6 marks)', questions: [
          { text: '(a) What is an algorithm and what is the Complexity of the Algorithm? / (b) Write an algorithm for the bubble sort method.', marks: 6 },
          { text: '(a) What is space complexity? Write down the complexity of merge sort. / (b) Write and explain recursive binary search algorithm. / (c) Write Divide and Conquer algorithm with detailed explanation.', marks: 6 },
          { text: '(a) Explain path, cycle and directed acyclic graph with proper examples. / (b) Explain Directed Acyclic Graphs with Examples. / (c) Use Kruskal\'s algorithm to find out the minimum spanning tree for the graph.', marks: 6 }
        ]}
      ]
    },
    {
      id: 'jun2022-c', title: 'Computer Programming in C', subject: 'Computer Programming in C', code: '307/1(N)',
      year: 'Jun 2022', fullMarks: 60, time: '3 hours',
      instructions: 'Answer questions from Group-A, B & C as directed.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten)', questions: [
          { n: 'i', text: "'C' is often called a", marks: 1, options: ['Object oriented language', 'High level language', 'Assembly language', 'Machine level language'], ans: 1 },
          { n: 'ii', text: 'Which operator has the lowest priority?', marks: 1, options: ['++', '%', '+', '||'], ans: 3 },
          { n: 'iii', text: 'Which escape character begins a new line in C?', marks: 1, options: ['\\a', '\\b', '\\v', '\\n'], ans: 3 },
          { n: 'iv', text: 'Which is false?', marks: 1, options: ['A variable defined once can be defined again with different scope', 'A single variable cannot be defined with two different types in the same scope', 'A variable must be declared and defined at the same time', 'A variable refers to a location in memory'], ans: 2 },
          { n: 'v', text: 'strcpy(s1,s2) means', marks: 1, options: ['copies s1 into s2', 'copies s2 into s1', 'copies both', 'none'], ans: 1 },
          { n: 'vi', text: 'File manipulation functions in C available in header file', marks: 1, options: ['streams.h', 'stdio.h', 'stdlib.h', 'files.h'], ans: 1 },
          { n: 'vii', text: 'What is the limit for number of functions in a C Program?', marks: 1, options: ['16', '31', '32', 'No Limit'], ans: 3 },
          { n: 'viii', text: 'Address stored in the pointer variable is of type', marks: 1, options: ['Integer', 'Float', 'Array', 'Character'], ans: 0 },
          { n: 'ix', text: 'int i=−5; k=i%4; printf → output?', marks: 1, options: ['Compile time error', '−1', '1', 'None'], ans: 1 },
          { n: 'x', text: 'How many times will for(j=1; j<=10; j=j−1) execute?', marks: 1, options: ['forever', 'never', '0', '1'], ans: 0 },
          { n: 'xi', text: 'int r, x=2; float y=5; r=y%x; printf("%d",r) → ?', marks: 1, options: ['1', '0', '2', 'Compile error'], ans: 1 },
          { n: 'xii', text: 'The machine registers are sometimes called', marks: 1, options: ['local variables', 'accumulator', 'static variables', 'None'], ans: 1 },
          { n: 'xiii', text: 'The value of −17%5 is', marks: 1, options: ['3.4', '3', '−3', 'None'], ans: 2 },
          { n: 'xiv', text: 'x=5; y=x++; The values of x and y will be', marks: 1, options: ['x=5,y=6', 'y=5,x=6', 'x=5,y=5', 'x=6,y=6'], ans: 0 },
          { n: 'xv', text: 'Which is valid C expression?', marks: 1, options: ['int my_num = 100,000;', 'int num = 100000;', 'int my-num = 1000;', 'int $my_num = 10000'], ans: 1 }
        ]},
        { name: 'Group A — Q2 Fill in the blanks (any ten)', questions: [
          { n: 'i', text: 'Long int l; in 32-bit compiler occupies ___ bytes in main memory.', marks: 1 },
          { n: 'ii', text: 'The C language consist of ___ keywords.', marks: 1 },
          { n: 'iii', text: 'Each string is terminated with a ___ character.', marks: 1 },
          { n: 'iv', text: 'scanf() is a predefined function in ___ header file.', marks: 1 },
          { n: 'v', text: '___ is equivalent to a = a−1.', marks: 1 },
          { n: 'vi', text: '___ is unconditional control structure in C.', marks: 1 },
          { n: 'vii', text: 'The EOF is equivalent to ___.', marks: 1 },
          { n: 'viii', text: 'If the function returns no value then it is called ___.', marks: 1 },
          { n: 'ix', text: 'The union holds ___.', marks: 1 },
          { n: 'x', text: 'By default a variable is assigned with ___ in static storage class.', marks: 1 },
          { n: 'xi', text: 'Array subscripts in C always start at ___.', marks: 1 },
          { n: 'xii', text: 'The operator "--" is known as ___ operator.', marks: 1 },
          { n: 'xiii', text: 'If a is an integer variable, a=11/2 will store in a: ___.', marks: 1 },
          { n: 'xiv', text: 'The C language was originally developed from ___ language.', marks: 1 }
        ]},
        { name: 'Group A — Q3 Answer (any ten)', questions: [
          { n: 'i', text: 'What is keyword?', marks: 1 },
          { n: 'ii', text: 'What is prototype declaration of a function?', marks: 1 },
          { n: 'iii', text: 'What do you mean by library function in C program?', marks: 1 },
          { n: 'iv', text: 'What do you mean by debugging?', marks: 1 },
          { n: 'v', text: 'What is the difference between declaring a header file with <> and ""?', marks: 1 },
          { n: 'vi', text: 'What is the use of a \'\\0\' character?', marks: 1 },
          { n: 'vii', text: 'What is a syntax error?', marks: 1 },
          { n: 'viii', text: 'What is token?', marks: 1 },
          { n: 'ix', text: 'Write the difference between = and == in C programming.', marks: 1 },
          { n: 'x', text: 'What is global variable?', marks: 1 },
          { n: 'xi', text: 'What is malloc()', marks: 1 },
          { n: 'xii', text: 'What is typecasting?', marks: 1 },
          { n: 'xiii', text: 'What is the job of Assembler in C programming?', marks: 1 },
          { n: 'xiv', text: 'What are macros?', marks: 1 }
        ]},
        { name: 'Group B — Q4 (any six)', questions: [
          { text: 'What is Bit wise operation in C?', marks: 2 },
          { text: 'What is header file?', marks: 2 },
          { text: 'Write down the advantage of the Structured program.', marks: 2 },
          { text: 'State the types of User-Defined Functions.', marks: 2 },
          { text: 'What is the difference between do-while and while loop?', marks: 2 },
          { text: 'Evaluate c=a+++--b-a+++b where a=8,b=4.', marks: 2 },
          { text: 'Convert (167) base 10 to binary.', marks: 2 },
          { text: 'Explain sizeof operator with example.', marks: 2 },
          { text: 'Write the differences between Compiler and Interpreter.', marks: 2 },
          { text: 'Name the types of Arrays.', marks: 2 },
          { text: 'What is looping in C?', marks: 2 },
          { text: 'Differentiate Source Codes from Object Codes.', marks: 2 }
        ]},
        { name: 'Group C — Q5–Q7 (any one from each)', questions: [
          { text: '(a) What do you mean by associativity of an operator? Explain break and continue with example. / (b) Write a program to calculate GCD of two numbers. Why goto should be avoided? / (c) What do you mean by nested loop structure? Write a program to find the sum of the series up to n terms.', marks: 6 },
          { text: '(a) Discuss with programming examples the different types of String Handling Function in C. / (b) Discuss different Storage Class with example. / (c) Write a C program to find reverse of a string.', marks: 6 },
          { text: '(a) What do you mean by a pointer to a function? Write a C program to access a one dimensional array using pointer. / (b) Write a recursive function to return sum of first 25 natural numbers. / (c) Write a C program for reading and writing integer values using Dynamic Memory Allocation.', marks: 6 }
        ]}
      ]
    },
    {
      id: 'jun2022-py', title: 'Scripting Languages (Python)', subject: 'Scripting Languages (Python)', code: '307/2(N)',
      year: 'Jun 2022', fullMarks: 60, time: '3 hours',
      instructions: 'Answer questions from Group-A, B & C as directed.',
      groups: [
        { name: 'Group A — Q1 MCQ (any 10)', questions: [
          { n: 'i', text: 'Which one of the following is not a keyword in Python?', marks: 1, options: ['pass', 'eval', 'assert', 'nonlocal'], ans: 1 },
          { n: 'ii', text: 'The input() function takes user\'s input as a', marks: 1, options: ['integer', 'float', 'string', 'character'], ans: 2 },
          { n: 'iii', text: 'x=[\'ab\',\'cd\']; for i in x: x.append(i.upper()); print(x) → output?', marks: 1, options: ['[\'AB\',\'CD\']', '[\'ab\',\'cd\',\'AB\',\'CD\']', '[\'ab\',\'cd\']', 'none'], ans: 2 },
          { n: 'iv', text: 'Which statement terminates the execution of the nearest enclosing loop?', marks: 1, options: ['pass', 'break', 'continue', 'jump'], ans: 1 },
          { n: 'v', text: 'Output of x<<2 if x=1?', marks: 1, options: ['4', '2', '1', '8'], ans: 0 },
          { n: 'vi', text: 'The default access mode is', marks: 1, options: ['r', 'w', 'rb', 'wb'], ans: 0 },
          { n: 'vii', text: 'DRY principle makes the code', marks: 1, options: ['Reusable', 'Loop forever', 'Bad and repetitive', 'Complex'], ans: 0 },
          { n: 'viii', text: 'Output of min(max(False,−3,−4), 2, 7)?', marks: 1, options: ['−3', '−4', 'error', 'false'], ans: 1 },
          { n: 'ix', text: 'Output of round(4.576)?', marks: 1, options: ['4', '4.6', '5', '4.5'], ans: 2 },
          { n: 'x', text: 'Which function is called an anonymous function?', marks: 1, options: ['Lambda', 'Map', 'Filter', 'Reduce'], ans: 0 },
          { n: 'xi', text: 'What does pip stand for?', marks: 1, options: ['Unlimited length', 'All private members…', 'Preferred Installer Program', 'None'], ans: 2 },
          { n: 'xii', text: 'Which function finds the version of python?', marks: 1, options: ['sys.version(1)', 'sys.version(0)', 'sys.version()', 'sys.version'], ans: 2 },
          { n: 'xiii', text: 'Output of print(10,20,30,sep="/")?', marks: 1, options: ['102030', '10/20/30', '10\\20\\30', 'error'], ans: 1 },
          { n: 'xiv', text: 'Which of the following is a Python tuple?', marks: 1, options: ['{1, 2, 3}', '{}', '[1, 2, 3]', '(1, 2, 3)'], ans: 3 },
          { n: 'xv', text: 'for j in range(1,5): print(j) → output?', marks: 1, options: ['1234', 'indentation error', '1 2 3 4 (each on line)', 'j'], ans: 2 }
        ]},
        { name: 'Group A — Q2 Fill in the blanks (any ten)', questions: [
          { n: 'i', text: '___ is keywords in Python.', marks: 1 },
          { n: 'ii', text: 'The Python built-in function ___ works with pattern.', marks: 1 },
          { n: 'iii', text: 'Django supports the ___ pattern.', marks: 1 },
          { n: 'iv', text: 'a, b = b, a — the ___ command is used (swap).', marks: 1 },
          { n: 'v', text: 'To convert \'5\' into int data type ___.', marks: 1 },
          { n: 'vi', text: 'open() function is used for ___.', marks: 1 },
          { n: 'vii', text: 'a=10<<2, b=34>>10, c=7|13, d=12//2 → print(a,b,c,d) = ___.', marks: 1 },
          { n: 'viii', text: 'To find xʸ you will use ___ operator.', marks: 1 },
          { n: 'ix', text: 'A program in python is stored with a ___ extension.', marks: 1 },
          { n: 'x', text: 'The value of set([1,1,2,2,3]) is ___.', marks: 1 },
          { n: 'xi', text: '___ method is used to delete a file.', marks: 1 },
          { n: 'xii', text: 'The ___ statement is a combination of an else statement and an if statement.', marks: 1 },
          { n: 'xiii', text: 'time.asctime(time.localtime()) prints the ___ format.', marks: 1 },
          { n: 'xiv', text: '___ is used to define a block of code in Python language.', marks: 1 },
          { n: 'xv', text: '13//(4+3%5) evaluates to ___.', marks: 1 }
        ]},
        { name: 'Group A — Q3 Answer (any ten)', questions: [
          { n: 'i', text: 'What is a lambda function?', marks: 1 },
          { n: 'ii', text: 'What is an Interpreted language?', marks: 1 },
          { n: 'iii', text: 'What is the purpose of isatty()?', marks: 1 },
          { n: 'iv', text: 'What are python iterators?', marks: 1 },
          { n: 'v', text: 'What is Scope in Python?', marks: 1 },
          { n: 'vi', text: 'How to comment multiple lines in python?', marks: 1 },
          { n: 'vii', text: 'Explain find() function.', marks: 1 },
          { n: 'viii', text: 'How will you capitalize the first letter of string?', marks: 1 },
          { n: 'ix', text: 'What is the purpose of flush()?', marks: 1 },
          { n: 'x', text: 'What are Python dictionaries?', marks: 1 },
          { n: 'xi', text: 'How can you generate random numbers?', marks: 1 },
          { n: 'xii', text: 'What is PEP 8?', marks: 1 },
          { n: 'xiii', text: 'What is the purpose of the PYTHONPATH environment variable?', marks: 1 },
          { n: 'xiv', text: 'Is python a case-sensitive language?', marks: 1 }
        ]},
        { name: 'Group B — Q4 (any six)', questions: [
          { text: 'What is slicing?', marks: 2 },
          { text: 'What are membership operators?', marks: 2 },
          { text: 'Differentiate between continue and break statement.', marks: 2 },
          { text: 'Differentiate between globals() and locals()', marks: 2 },
          { text: 'Name two file built-in functions. Give their syntax.', marks: 2 },
          { text: 'What is the difference between Python Arrays and lists?', marks: 2 },
          { text: 'Give two ways to convert a number into a string.', marks: 2 },
          { text: 'B=3, A=2. Swap the values of these variables.', marks: 2 },
          { text: 'How can the ternary operators be used in python?', marks: 2 },
          { text: 'How do you insert a static file to a template in Django?', marks: 2 },
          { text: 'Is Django better than Flask?', marks: 2 },
          { text: 'Write a Python code to add the values of two variables.', marks: 2 }
        ]},
        { name: 'Group C — Q5–Q7 (any one from each)', questions: [
          { text: '(a) Explain the basic data types available in Python with examples. / (b) Difference between list and tuples? Key features of Python? / (c) Write a Python program to print the factorial of a number.', marks: 6 },
          { text: '(a) What is difference between module and package? Is pandas a module or package? / (b) Explain different types of loops with suitable examples. / (c) Write a python program to check whether the number is a palindrome.', marks: 6 },
          { text: '(a) What are input and output files? How do you use them in Python? / (b) Write a Python program to calculate the length of a string. / (c) Write a python function to print multiplication table from 1 to 10.', marks: 6 }
        ]}
      ]
    },
    {
      id: 'jun2022-ds', title: 'Data Structures', subject: 'Data Structures', code: '307/3(N)',
      year: 'Jun 2022', fullMarks: 60, time: '3 hours',
      instructions: 'Answer questions from Group-A, B & C as directed.',
      groups: [
        { name: 'Group A — Q1 MCQ (any 10)', questions: [
          { n: 'i', text: '___ data structure is defined as a collection of similar data elements?', marks: 1, options: ['Arrays', 'Structs', 'Trees', 'Graphs'], ans: 0 },
          { n: 'ii', text: 'Which function places an element on the stack?', marks: 1, options: ['Pop', 'Push', 'Peek', 'isEmpty'], ans: 1 },
          { n: 'iii', text: 'How do you initialize an array in C?', marks: 1, options: ['int arr{3]={1,2,3};', 'int arr(3)={1,2,3};', 'int arr[3]={1,2,3};', 'int arr(3)=(1,2,3);'], ans: 2 },
          { n: 'iv', text: 'Reverse polish notation is the other name of', marks: 1, options: ['Infix expression', 'Prefix Expression', 'Postfix Expression', 'None'], ans: 2 },
          { n: 'v', text: 'A normal queue implemented using array of size MAX gets full when', marks: 1, options: ['Rear = MAX_SIZE − 1', 'Front = (rear+1) mod MAX_SIZE', 'Front = rear + 1', 'Rear = front'], ans: 0 },
          { n: 'vi', text: 'What is the value of the postfix expression 6 3 2 4 + - *?', marks: 1, options: ['1', '40', '74', '−18'], ans: 3 },
          { n: 'vii', text: 'Maximum number of swaps in Selection Sort for n elements?', marks: 1, options: ['n−1', 'n', '1', 'n²'], ans: 0 },
          { n: 'viii', text: 'If TOP=MAX-1, then the stack is', marks: 1, options: ['full', 'empty', 'contains some data', 'none'], ans: 0 },
          { n: 'ix', text: 'Which traversal outputs the data in sorted order in a BST?', marks: 1, options: ['Preorder', 'Inorder', 'Postorder', 'Level order'], ans: 1 },
          { n: 'x', text: 'Time complexity of building a heap from n elements', marks: 1, options: ['O(n² log n)', 'O(n log n)', 'O(n²)', 'O(n log n log n)'], ans: 1 },
          { n: 'xi', text: 'Pushing into a stack of size 5 already having five elements → the stack becomes', marks: 1, options: ['Overflow', 'Crash', 'Underflow', 'User flow'], ans: 0 },
          { n: 'xii', text: 'In the given connected graph G, value of rad(G) and diam(G)?', marks: 1, options: ['3, 2', '2, 2', '3, 3', '2, 3'], ans: 3 }
        ]},
        { name: 'Group A — Q2 Fill in the blanks (any ten)', questions: [
          { n: 'i', text: 'A tree is ___ data structure.', marks: 1 },
          { n: 'ii', text: 'The clrscr() function is kept in ___ header file.', marks: 1 },
          { n: 'iii', text: 'A tree node that has no children is called a ___ node.', marks: 1 },
          { n: 'iv', text: 'Breaking a program into several functions is called ___.', marks: 1 },
          { n: 'v', text: 'The #define pi 3.14 is a ___ statement.', marks: 1 },
          { n: 'vi', text: 'Adding an element in a queue is called ___ operation.', marks: 1 },
          { n: 'vii', text: 'The pointer without a data type is ___.', marks: 1 },
          { n: 'viii', text: 'A loop inside another loop is called ___.', marks: 1 },
          { n: 'ix', text: '___ stores the non-homogeneous data elements.', marks: 1 },
          { n: 'x', text: 'Process of removing an element from stack is called ___.', marks: 1 },
          { n: 'xi', text: 'Circular Queue is also known as ___.', marks: 1 },
          { n: 'xii', text: 'If a user tries to remove an element from an empty stack it is called ___.', marks: 1 },
          { n: 'xiii', text: 'The complexity to delete a node from the end of linked list is ___.', marks: 1 },
          { n: 'xiv', text: '___ is the logical container of a data item.', marks: 1 },
          { n: 'xv', text: 'Height of binary tree = maximum number of edges from root to leaf. Max nodes in a binary tree of height h is ___.', marks: 1 },
          { n: 'xvi', text: 'The malloc function returns ___ when the allocation fails.', marks: 1 }
        ]},
        { name: 'Group A — Q3 Answer (any ten)', questions: [
          { n: 'i', text: 'What is FIFO?', marks: 1 },
          { n: 'ii', text: 'What is a leaf node?', marks: 1 },
          { n: 'iii', text: 'What is BST?', marks: 1 },
          { n: 'iv', text: 'Memory space for an array is allocated in compile-time or in run time?', marks: 1 },
          { n: 'v', text: 'Define De-Queue?', marks: 1 },
          { n: 'vi', text: 'What is Backtracking?', marks: 1 },
          { n: 'vii', text: 'Explain about dummy header.', marks: 1 },
          { n: 'viii', text: 'Write the method of Bubble Sort.', marks: 1 },
          { n: 'ix', text: 'Write the full form of MST.', marks: 1 },
          { n: 'x', text: 'What are the disadvantages of linked list?', marks: 1 },
          { n: 'xi', text: 'Define queue full condition.', marks: 1 },
          { n: 'xii', text: 'What is rear of a queue?', marks: 1 }
        ]},
        { name: 'Group B — Q4 (any six)', questions: [
          { text: 'What is complete binary tree?', marks: 2 },
          { text: 'Write prefix form of the expression: (A+B*C)-(D/B)', marks: 2 },
          { text: 'What do you understand by radix sort?', marks: 2 },
          { text: 'Write two applications of queue.', marks: 2 },
          { text: '10, 5, 1, 7, 40, 50 is given preorder traversal of a BST. Find the same tree? Write the post-order traversal.', marks: 2 },
          { text: 'What is doubly linked list?', marks: 2 },
          { text: 'What is hashing?', marks: 2 },
          { text: 'What is quick sort?', marks: 2 },
          { text: 'What is sparse matrix?', marks: 2 },
          { text: 'Give infix notation with an example.', marks: 2 },
          { text: 'What do you understand by stack underflow and stack overflow?', marks: 2 },
          { text: 'What is collision resolution technique?', marks: 2 }
        ]},
        { name: 'Group C — Q5–Q7 (any one from each)', questions: [
          { text: '(a) Define ADT with example. / (b) Define data structure & explain types. / (c) Define a graph. Explain different representation of graph.', marks: 6 },
          { text: '(a) Write Ackerman function value for given inputs. / (b) Evaluate postfix expression. / (c) Given Pre-order and In-order traversal of binary tree. Draw the tree and write its Post-order traversal — Pre: A B D I E J C F G K, In: D I B E J A F C K G.', marks: 6 },
          { text: '(a) Write pseudocode to implement a circular queue using an array. / (b) Explain the Polynomial equation of linked list: 3x⁵ + 2x³ − 5x + 2 = 0. / (c) Write a recursive algorithm for binary tree traversal with an example.', marks: 6 }
        ]}
      ]
    },
    {
      id: 'jun2022-cso', title: 'Computer System Organization', subject: 'Computer System Organization', code: '307/4(N)',
      year: 'Jun 2022', fullMarks: 60, time: '3 hours',
      instructions: 'Answer questions from Group-A, B & C as directed.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten)', questions: [
          { n: 'i', text: 'The number of successful accesses to memory stated as a fraction is called', marks: 1, options: ['Access rate', 'Success rate', 'Hit rate', 'Miss rate'], ans: 2 },
          { n: 'ii', text: 'The final addition sum of 0110 & 0110 is', marks: 1, options: ['1101', '1111', '1001', '1100'], ans: 3 },
          { n: 'iii', text: 'CSA stands for', marks: 1, options: ['Computer Service Architecture', 'Computer Speed Addition', 'Carry Save Addition', 'None'], ans: 2 },
          { n: 'iv', text: 'Individual control word of the micro routine are called', marks: 1, options: ['Micro task', 'Micro instruction', 'Micro operation', 'Micro Command'], ans: 1 },
          { n: 'v', text: 'Which circuit converts binary data into decimal?', marks: 1, options: ['Decoder', 'Encoder', 'Code converter', 'Multiplexer'], ans: 0 },
          { n: 'vi', text: 'The situation wherein the data of operands are not available is called', marks: 1, options: ['Data hazard', 'Stock', 'Deadlock', 'Structural hazard'], ans: 0 },
          { n: 'vii', text: 'Full form of CISC?', marks: 1, options: ['Complex Instruction Sequential Compilation', 'Complete Instruction Sequential Compilation', 'Computer Integrated Sequential Compiler', 'Complex Instruction Set Computer'], ans: 3 },
          { n: 'viii', text: 'Alternate way of writing ADD #5,R1 is', marks: 1, options: ['ADD [5],[R1]', 'ADDI', 'ADDIME 5,[R1]', 'There is no other way'], ans: 1 },
          { n: 'ix', text: 'In order to read multiple bytes of a row at the same time we make use of', marks: 1, options: ['Memory extension', 'Cache', 'Shift register', 'Latch'], ans: 2 },
          { n: 'x', text: 'In full adders the sum circuit is implemented using', marks: 1, options: ['AND & OR gates', 'NAND gate', 'XOR', 'XNOR'], ans: 2 },
          { n: 'xi', text: 'Computer address bus is', marks: 1, options: ['Unidirectional', 'Bidirectional', 'Multidirectional', 'None'], ans: 0 },
          { n: 'xii', text: 'Which bus connects the CPU to a memory on the system board?', marks: 1, options: ['Expansion bus', 'Width bus', 'System bus', 'None'], ans: 2 },
          { n: 'xiii', text: 'Instructions used for reading an input port and writing an output port respectively', marks: 1, options: ['MOV, XCHG', 'MOV, IN', 'IN, MOV', 'IN, OUT'], ans: 3 },
          { n: 'xiv', text: 'Micro operation is shown as:', marks: 1, options: ['R1←R2', 'R1+R2', 'Both', 'None'], ans: 0 },
          { n: 'xv', text: 'An interrupt that can be temporarily ignored is', marks: 1, options: ['Vectored interrupt', 'Non-maskable interrupt', 'Maskable interrupt', 'High priority interrupt'], ans: 2 }
        ]},
        { name: 'Group A — Q2 Fill in the blanks (any ten)', questions: [
          { n: 'i', text: '___ is used to store data, instructions and results permanently.', marks: 1 },
          { n: 'ii', text: 'ROM is generally used to store ___.', marks: 1 },
          { n: 'iii', text: 'Gray Code is also called as ___.', marks: 1 },
          { n: 'iv', text: '___ memory increases the apparent size of physical memory.', marks: 1 },
          { n: 'v', text: 'A high speed memory placed between the CPU and the primary memory is ___.', marks: 1 },
          { n: 'vi', text: 'In 8086 address bus is of ___ bits.', marks: 1 },
          { n: 'vii', text: 'Bias value for single-precision floating point numbers is ___.', marks: 1 },
          { n: 'viii', text: 'MOV AX, [2450] is an example of ___ addressing mode.', marks: 1 },
          { n: 'ix', text: 'Loop unrolling is a technique to improve ___.', marks: 1 },
          { n: 'x', text: 'Page table resides in ___.', marks: 1 },
          { n: 'xi', text: 'What is logical address? ___', marks: 1 },
          { n: 'xii', text: '___ is required to start a computer (bootstrap).', marks: 1 }
        ]},
        { name: 'Group B — Q4 (any six)', questions: [
          { text: 'What are the three main elements of the Control unit?', marks: 2 },
          { text: 'What is Cache memory?', marks: 2 },
          { text: '2\'s complement representation of −6?', marks: 2 },
          { text: 'What is clock signal in COA?', marks: 2 },
          { text: 'Is USB a bus?', marks: 2 },
          { text: 'What do you mean by the write-back policy?', marks: 2 },
          { text: 'What is RISC Pipeline?', marks: 2 },
          { text: 'What size of MUXs are needed (given circuit)?', marks: 2 }
        ]},
        { name: 'Group C — Q5–Q7 (any one from each)', questions: [
          { text: '(a) Explain the components of the system and what is micro operation? / (b) Represent (12.625)₁₀ in 32 bit floating point representation. / (c) Describe the Von-Neumann Architecture with diagram? Explain the Bus Structure with examples.', marks: 6 },
          { text: '(a) Describe the Flag Register of 8086 microprocessor. / (b) Perform multiplication between 23 and 17 using fixed point multiplication algorithm. / (c) Key characteristics of micro-programmed control? Explain different types of micro operation.', marks: 6 },
          { text: '(a) Discuss the various mapping techniques used in cache memory. / (b) What is virtual memory? How does it work? / (c) How can you interface RAM and the ROM/EPROM to microprocessor 8086? What is the use of EPROM?', marks: 6 }
        ]}
      ]
    },
    /* ================= MARCH 2023 ================= */
    {
      id: 'mar2023-ds', title: 'Data Structures', subject: 'Data Structures', code: '307/3',
      year: 'Mar 2023', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 of Group A compulsory (loose script, 30 min). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any twenty)', questions: [
          { n: 'i', text: '___ is a pile in which items are added at one end and removed from the other.', marks: 1, options: ['List', 'Queue', 'Stack', 'Array'], ans: 2 },
          { n: 'ii', text: 'Which of the following is non-linear data structure?', marks: 1, options: ['Trees', 'Stacks', 'Strings', 'All of the above'], ans: 0 },
          { n: 'iii', text: 'Which is not the operation that can be performed on queue?', marks: 1, options: ['Traversal', 'Insertion', 'Deletion', 'Retrieval'], ans: 3 },
          { n: 'iv', text: 'Which is/are the application(s) of stack?', marks: 1, options: ['Function calls', 'Large number Arithmetic', 'Evaluation of arithmetic expressions', 'All of the above'], ans: 3 },
          { n: 'v', text: 'Which of the following data structures are indexed structures?', marks: 1, options: ['Stack', 'Linked lists', 'Linear arrays', 'None'], ans: 2 },
          { n: 'vi', text: 'Linear arrays are also called', marks: 1, options: ['One-dimensional array', 'Vertical array', 'Horizontal array', 'All of the above'], ans: 0 },
          { n: 'vii', text: 'Binary trees with threads are called', marks: 1, options: ['Special trees', 'Pointer trees', 'Threaded trees', 'None'], ans: 2 },
          { n: 'viii', text: 'In Binary trees nodes with no successor are called', marks: 1, options: ['End nodes', 'Final nodes', 'Last nodes', 'Terminal nodes'], ans: 3 },
          { n: 'ix', text: 'The depth Dn of a complete binary tree of n nodes is given by', marks: 1, options: ['Dn = n log₂n', 'Dn = log₂(n+1) − 1', 'Dn = log₂n', 'Dn = log₂(n+1)'], ans: 1 },
          { n: 'x', text: 'Every node N in a binary tree T except the root has a unique parent called the', marks: 1, options: ['Predecessor', 'Antecedents', 'Precursor', 'None'], ans: 0 },
          { n: 'xi', text: 'The in-order traversal of tree will yield a sorted listing of elements in', marks: 1, options: ['Merging', 'AVL Trees', 'Binary trees', 'Binary search trees'], ans: 3 },
          { n: 'xii', text: 'The post-order traversal of a binary tree is DEBFCA. Find the pre-order traversal', marks: 1, options: ['ABFCDE', 'ADBFEC', 'ABDECF', 'ABDCEF'], ans: 3 },
          { n: 'xiii', text: 'Three standard ways of traversing a binary tree T with root R', marks: 1, options: ['Prefix, infix, postfix', 'Pre-process, in-process, post-process', 'Pre-traversal, in-traversal, post-traversal', 'Pre-order, in-order, post-order'], ans: 3 },
          { n: 'xiv', text: 'A full binary tree with n leaves contains', marks: 1, options: ['n−1 nodes', 'log₂n nodes', '2n−1 nodes', '2ⁿ nodes'], ans: 2 },
          { n: 'xv', text: 'The smallest element of an array\'s index is', marks: 1, options: ['extraction', 'range', 'lower bound', 'upper bound'], ans: 2 },
          { n: 'xvi', text: 'Breadth First Search on a graph is a ___', marks: 1, options: ['queue', 'stack', 'array', 'all'], ans: 0 },
          { n: 'xvii', text: 'The data structure required to evaluate a postfix expression is', marks: 1, options: ['queue', 'stack', 'linked-list', 'all'], ans: 1 },
          { n: 'xviii', text: 'The postfix form of A*B+C/D is', marks: 1, options: ['AB*C/D+', 'AB*CD/+', '*AB/CD+', 'A*BC+/D'], ans: 1 },
          { n: 'xix', text: 'A linear collection of data elements where the elements are linked by means of pointer is called', marks: 1, options: ['Linked list', 'node list', 'abstract data type', 'None'], ans: 0 },
          { n: 'xx', text: 'For an undirected graph with n vertices and e edges, the sum of the degree of each vertex is equal to', marks: 1, options: ['2n', '2e', '(e+1)/2', '(2n−1)/2'], ans: 1 },
          { n: 'xxi', text: 'Which data structure is nonlinear type?', marks: 1, options: ['Array', 'Graph', 'Stack', 'Queue'], ans: 1 },
          { n: 'xxii', text: 'When new data are to be inserted but there is no available space, this situation is called', marks: 1, options: ['Overflow', 'Underflow', 'houseful', 'memory full'], ans: 0 },
          { n: 'xxiii', text: 'A data structure where elements can be added or removed at either end but not in the middle is called', marks: 1, options: ['Stacks', 'queues', 'dequeue', 'linked lists'], ans: 2 },
          { n: 'xxiv', text: 'Which of the following is not the type of queue?', marks: 1, options: ['Priority queue', 'Circular queue', 'Ordinary queue', 'Single ended queue'], ans: 3 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'Define Primitive and Non-Primitive data structure with example. Define Linear and Non-linear data structure with example. Differentiate between data type and data structure.', marks: '3+3+4' },
          { text: 'Write an algorithm for PUSH and POP Operations on STACK using array. Convert the infix expression (A−B/C) * (D*E−F) into prefix expression.', marks: '5+5' },
          { text: 'What are circular queues? Write the algorithms for inserting an element into and deleting an element from a circular queue. What is a DeQueue? Explain its operation with example.', marks: '5+3+2' },
          { text: 'Define with examples: (i) Header linked list (ii) Circular linked list. Write an algorithm to insert a node at the beginning of a single linked list.', marks: '4+6' },
          { text: 'Construct a binary tree: In-Order 7,9,4,2,5,1,3,6,8 — Pre-Order 1,2,4,7,9,5,3,6,8. What is a BST? Show the BST after adding 10,25,32,4,15,35,11,22 in order. What is the height of the created BST?', marks: '5+3+2' },
          { text: 'Write algorithm for Breadth First Search (BFS) and give the complexity.', marks: 10 },
          { text: 'Construct AVL tree from: {March, May, November, August, April, January, December, July}. Define B-tree of order m. When is it preferred to use B-trees?', marks: '5+3+2' },
          { text: 'Write a recursive function to calculate the GCD of two numbers. Write an algorithm to evaluate a postfix expression.', marks: '5+5' },
          { text: 'Write short notes on: (i) ADT (ii) Threaded Binary Tree. Write the in-order, pre-order and post-order traversal of the given binary tree.', marks: '4+6' }
        ]}
      ]
    },
    {
      id: 'mar2023-c', title: 'Computer Programming in C', subject: 'Computer Programming in C', code: 'JOT/A(N)',
      year: 'Mar 2023', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 of Group A compulsory (loose script, 30 min). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any twenty)', questions: [
          { n: 'i', text: 'Which is the correct way to declare a pointer?', marks: 1, options: ['int_ptr x', 'int *ptr', '*int ptr', 'none'], ans: 1 },
          { n: 'ii', text: 'What is the size of the int data type (in bytes) in C?', marks: 1, options: ['4', '8', '2', '1'], ans: 0 },
          { n: 'iii', text: 'How is an array initialized in C language?', marks: 1, options: ['int a[3] = {1, 2, 3};', 'int a = {1, 2, 3};', 'int a[] = new int[3];', 'int a(3) = [1, 2, 3];'], ans: 0 },
          { n: 'iv', text: 'A function', marks: 1, options: ['may or may not need input data', 'may or may not return a value', 'Both a and b', 'None'], ans: 2 },
          { n: 'v', text: 'How will you print \\n on the screen?', marks: 1, options: ['printf("\\n")', 'echo"\\n"', 'printf(\'\\n\')', 'printf("\\\\n")'], ans: 0 },
          { n: 'vi', text: 'If p is an integer pointer with value 1000, then p+5 will be?', marks: 1, options: ['1020', '1005', '1004', '1010'], ans: 0 },
          { n: 'vii', text: 'Which of the following are not standard header files in C?', marks: 1, options: ['stdio.h', 'stdlib.h', 'conio.h', 'None of the above'], ans: 2 },
          { n: 'viii', text: 'int a[]={1,2,3,4}; sum+=a[i] loop over 4 → printf("%d",sum)?', marks: 1, options: ['1', '4', '20', '10'], ans: 3 },
          { n: 'ix', text: 'int sum = 2+4/2+6*2; printf("%d",sum);', marks: 1, options: ['2', '15', '16', '18'], ans: 1 },
          { n: 'x', text: 'Which of the following is an entry controlled loop?', marks: 1, options: ['while loop', 'for loop', 'do-while loop', 'None'], ans: 2 },
          { n: 'xi', text: 'Which data structure can handle recursion in C?', marks: 1, options: ['Stack', 'Queue', 'Dqueue', 'None'], ans: 0 },
          { n: 'xii', text: 'Which of the following is NOT a storage class?', marks: 1, options: ['static', 'auto', 'register', 'export'], ans: 3 },
          { n: 'xiii', text: 'Who is the father of C language?', marks: 1, options: ['Steve Jobs', 'James Gosling', 'Dennis Ritchie', 'Rasmus Lerdorf'], ans: 2 },
          { n: 'xiv', text: 'Which of the following cannot be a variable name?', marks: 1, options: ['_count', 'int', 'CamelCase', 'export'], ans: 1 },
          { n: 'xv', text: 'Which of the following cannot be used with… (operator category check)', marks: 1, options: ['#', '$', '&', '@'], ans: 1 },
          { n: 'xvi', text: 'int a=5,b; b=a++; printf("%d %d",a,b);', marks: 1, options: ['6 5', '6 6', '5 5', '5 6'], ans: 0 },
          { n: 'xvii', text: 'If x=5 and y=3 then the value of x%y is', marks: 1, options: ['1', '2', '3', 'None'], ans: 1 },
          { n: 'xviii', text: 'If the function returns no value then it is called', marks: 1, options: ['Data type function', 'Calling function', 'Main function', 'Void function'], ans: 3 },
          { n: 'xix', text: 'In C compiler there are ___ keywords', marks: 1, options: ['30', '32', '31', '37'], ans: 1 },
          { n: 'xx', text: '&& is a/an ___ operator', marks: 1, options: ['arithmetic', 'logical', 'Unary', 'Bitwise AND'], ans: 1 },
          { n: 'xxi', text: 'The continue statement cannot be used with', marks: 1, options: ['for', 'switch', 'while', 'all of these'], ans: 1 },
          { n: 'xxii', text: 'Compiler converts the .c file into ___ file', marks: 1, options: ['obj file', 'exe file', 'lib file', 'batch file'], ans: 0 },
          { n: 'xxiii', text: '___ keyword used to transfer control from a function back to the calling function', marks: 1, options: ['switch', 'goto', 'go back', 'return'], ans: 3 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'Write a program to check whether a number is divisible by 5. Write a program to calculate the GCD of two numbers.', marks: '4+6' },
          { text: 'Differentiate between if-else ladder and switch statement. Write a program using else-if ladder to assign grades.', marks: '4+6' },
          { text: 'Write a program to print student marks of five subjects and calculate percentage, assign grade (A ≥90, B ≥80, C ≥70, D ≥60, F <40).', marks: 10 },
          { text: 'What is the use of goto statement? Give suitable example. Print patterns using nested loops.', marks: '4+6' },
          { text: 'Write a program in C to check whether a given matrix is an identity matrix. What is an array? State advantages of an array.', marks: '5+5' },
          { text: 'Discuss various storage classes used in C. Differentiate between call by value and call by address.', marks: '5+5' },
          { text: 'Explain string operations: strcmp() and strcat() with example. Write a C program to convert lowercase string to uppercase and vice versa (do not use string.h).', marks: '4+6' },
          { text: 'Write a program to add two numbers using pointers and function. What is pointer? State advantages of using pointer in C.', marks: '5+5' },
          { text: 'Write a program to find ASCII value of a character. Write a program to find all prime numbers between given interval using functions.', marks: '4+6' },
          { text: 'Explain with example: malloc(), calloc(), realloc(), free().', marks: '8' }
        ]}
      ]
    },
    {
      id: 'mar2023-algo', title: 'Algorithms', subject: 'Algorithms', code: '307/5(N)',
      year: 'Mar 2023', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 of Group A compulsory (loose script, 30 min). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any twenty)', questions: [
          { n: 'i', text: 'ADT full form', marks: 1, options: ['About Data Type', 'Abandoned Data Type', 'Abstract Data Type', 'Absolute Data Transaction'], ans: 2 },
          { n: 'ii', text: 'In a multiset, elements are arranged in an unordered manner, with elements having a multiplicity of 2 — count?', marks: 1, options: ['One', 'More than one', 'Zero', 'All of the above'], ans: 1 },
          { n: 'iii', text: 'Binary Search can be categorized into which of the following?', marks: 1, options: ['Graph algorithm', 'Divide and conquer', 'Greedy algorithm', 'Dynamic programming'], ans: 1 },
          { n: 'iv', text: 'What is the time complexity of binary search with iteration?', marks: 1, options: ['O(n log n)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 1 },
          { n: 'v', text: 'Which of the following is/are property/properties of a dynamic programming problem?', marks: 1, options: ['Optimal substructure', 'Overlapping sub-problems', 'Greedy approach', 'Both optimal substructure and overlapping sub-problems'], ans: 3 },
          { n: 'vi', text: 'A circuit that does not repeat vertices is called', marks: 1, options: ['a cycle', 'a path', 'a tree', 'a directed graph'], ans: 1 },
          { n: 'vii', text: 'Time complexity of Kruskal\'s algorithm (E edges, V vertices)?', marks: 1, options: ['O(log V)', 'O(E log V)', 'O(E²)', 'O(V log E)'], ans: 1 },
          { n: 'viii', text: 'Time complexity of insertion sort is', marks: 1, options: ['Linear', 'Quadratic', 'Cubic', 'Exponential'], ans: 1 },
          { n: 'ix', text: 'If A = {x, y, z}, number of elements of the power set of A is', marks: 1, options: ['3', '6', '8', '9'], ans: 2 },
          { n: 'x', text: 'Which option contains two equal sets?', marks: 1, options: ['X={5,6} Y={6}', 'X={5,6,8,9} Y={6,8,5,9}', 'X={5,6,9} Y={5,6}', 'X={5,6} Y={5,6,3}'], ans: 1 },
          { n: 'xi', text: 'Time complexity depends on', marks: 1, options: ['Compile time', 'Run time', 'both', 'None'], ans: 2 },
          { n: 'xii', text: 'Which of the following is a linear data structure?', marks: 1, options: ['Array', 'AVL Trees', 'Binary Trees', 'Graphs'], ans: 0 },
          { n: 'xiii', text: 'Maximum number of swaps in Selection Sort algorithm?', marks: 1, options: ['n−1', 'n', '1', 'n−2'], ans: 0 },
          { n: 'xiv', text: 'Which of the following has search efficiency of O(1)?', marks: 1, options: ['Tree', 'Heap', 'Hash Table', 'Linked-List'], ans: 2 },
          { n: 'xv', text: 'MST full form?', marks: 1, options: ['Maximum Spanning Tree', 'Maximum Sub Tree', 'Minimum Spanning Tree', 'Minimum Sub Tree'], ans: 2 },
          { n: 'xvi', text: 'If the array is already sorted, which of these algorithms will exhibit the best performance?', marks: 1, options: ['Selection Sort', 'Insertion Sort', 'Quick Sort', 'Heap Sort'], ans: 1 },
          { n: 'xvii', text: 'Maximum number of swaps in Bubble Sort for n elements?', marks: 1, options: ['n−1', 'n', '1', 'n(n−1)/2'], ans: 3 },
          { n: 'xviii', text: 'Two measures of the efficiency of an algorithm?', marks: 1, options: ['Time and space complexity', 'Data and space', 'Processor and memory', 'Complexity and capacity'], ans: 0 },
          { n: 'xix', text: 'If several elements are competing for the same bucket in the hash table, what is it called?', marks: 1, options: ['Diffusion', 'Replication', 'Collision', 'Duplication'], ans: 2 },
          { n: 'xx', text: 'Quick Sort algorithm is a', marks: 1, options: ['Dynamic Programming', 'Computer programming', 'Divide & Conquer Algorithm', 'Greedy algorithm'], ans: 2 },
          { n: 'xxi', text: 'Name of the data structure used by recursion is', marks: 1, options: ['Stack', 'Queue', 'Array', 'Linked list'], ans: 0 },
          { n: 'xxii', text: 'DAG full form?', marks: 1, options: ['Direct Aligned Graph', 'Direct Acyclic Graph', 'Defined Aligned Graph', 'Defined Acyclic Graph'], ans: 1 },
          { n: 'xxiii', text: 'Dijkstra\'s algorithm is known as', marks: 1, options: ['All pair shortest path', 'All pair longest path', 'Single Source longest Path', 'Single Source shortest path'], ans: 3 },
          { n: 'xxiv', text: 'Which of the following is true about Prim\'s algorithm?', marks: 1, options: ['initialises with a vertex', 'initialises with an edge', 'initialises with vertex which has smallest edge', 'initialises with a forest'], ans: 0 },
          { n: 'xxv', text: 'Which algorithms are used to find the shortest path from a source node to all other nodes in a weighted graph?', marks: 1, options: ['BFS', 'Dijkstra\'s Algorithm', 'Prims Algorithm', 'Kruskal\'s Algorithm'], ans: 1 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'What is Algorithm? Explain Big-Oh (O) asymptotic notation. What is Time complexity? Why are Time and Space Complexities important?', marks: '4+4+2' },
          { text: 'Find time complexity of: i=1; while(i<n){ printf("CST\\n"); i=i*2; } Explain the basic concept of divide and conquer algorithmic model.', marks: '4+6' },
          { text: 'Why complexity of binary search is O(log n)?', marks: 6 },
          { text: 'Explain the significance and advantage of height balancing in binary search tree. Write a pseudo code of insertion operation in binary search tree.', marks: '4+6' },
          { text: 'How does Prim\'s algorithm work? Find MST from given weighted graph using Kruskal\'s algorithm.', marks: '5+5' },
          { text: 'Explain Merge sort algorithm with suitable example.', marks: 10 },
          { text: 'What is hashing? Briefly discuss about different collision resolution techniques.', marks: '2+8' },
          { text: 'Write down Dijkstra\'s Shortest-Path Algorithm. Explain it with suitable example.', marks: '5+5' },
          { text: 'Write down Rabin-Karp algorithm for string matching. Compare Rabin Karp and KMP algorithm.', marks: '6+2' }
        ]}
      ]
    },
    {
      id: 'mar2023-py', title: 'Scripting Languages (Python)', subject: 'Scripting Languages (Python)', code: '307/2(N)',
      year: 'Mar 2023', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 of Group A compulsory. Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any twenty)', questions: [
          { n: 'i', text: 'Which of the following is a Python tuple?', marks: 1, options: ['[1, 2, 3]', '(1, 2, 3)', '{1, 2, 3}', '{3}'], ans: 1 },
          { n: 'ii', text: 'What is the type of each element in sys.argv?', marks: 1, options: ['set', 'list', 'tuple', 'string'], ans: 3 },
          { n: 'iii', text: 'Output of print("diploma"[2:-1])?', marks: 1, options: ['plom', 'pl', 'iploma', 'iplom'], ans: 0 },
          { n: 'iv', text: 'Which one is known as membership operator?', marks: 1, options: ['in', 'not in', 'both a and b', 'is'], ans: 2 },
          { n: 'v', text: 'Name the Library modules for sin() and randint()', marks: 1, options: ['math', 'random', 'math & random', 'None'], ans: 2 },
          { n: 'vi', text: 'Identify the package manager for Python packages or modules.', marks: 1, options: ['Matplotlib', 'python package', 'PIP', 'plt.show()'], ans: 2 },
          { n: 'vii', text: 'Which is the correct form of declaration of dictionary?', marks: 1, options: ['Day ={1:\'monday\',2:\'tuesday\'}', 'Day =(1:\'monday\',…)', 'Day= [1:\'monday\',…]', 'None'], ans: 0 },
          { n: 'viii', text: 'Identify the valid declaration: L = …', marks: 1, options: ['tuple', 'dictionary', 'array', 'list'], ans: 3 },
          { n: 'ix', text: 'dict={"abc":5,"def":6,"ghi":7}; print(dict[0]) → output?', marks: 1, options: ['abc', '5', '{"abc":5}', 'Error'], ans: 3 },
          { n: 'x', text: 'Which of the following is False?', marks: 1, options: ['capitalize() returns string by converting first letter to uppercase', 'lower() converts whole string to lowercase', 'String is immutable', 'None of these'], ans: 3 },
          { n: 'xi', text: 'Which operator has the lowest priority?', marks: 1, options: ['or', 'and', '*', '**'], ans: 0 },
          { n: 'xii', text: 'Which is valid arithmetic in Python?', marks: 1, options: ['//', '**', 'mod', 'all'], ans: 1 },
          { n: 'xiii', text: 'list1=[6,13,3,24,0,91,8,751]; which gives output [13,24,91,751]?', marks: 1, options: ['print(list1[1:7:2])', 'print(list1[0:7:2])', 'print(list1[0:8:2])', 'print(list1[1:8:2])'], ans: 3 },
          { n: 'xiv', text: 'Which is True regarding lists in Python?', marks: 1, options: ['Lists are immutable', 'Size must be specified before initialization', 'Elements can be of different data types', 'None'], ans: 2 },
          { n: 'xv', text: 'def func(stdname, Stdage=30): print(stdname, Stdage); func("Neha") → ?', marks: 1, options: ['Neha 30', 'Neha', 'error', 'Neha None'], ans: 1 },
          { n: 'xvi', text: 'Modes of Python interpreters are', marks: 1, options: ['Interactive', 'Script', 'Both', 'None'], ans: 2 },
          { n: 'xvii', text: 'datetime.date(2022,12,18) → output?', marks: 1, options: ['Error', '2022-18-12', '2022-12-18', '18-12-2022'], ans: 2 },
          { n: 'xviii', text: 'Output of print(all([10, 8, 6, 4, 0]))?', marks: 1, options: ['True', 'False', 'None', 'Error'], ans: 1 },
          { n: 'xix', text: 'To return the length of string str1 what command do we execute?', marks: 1, options: ['str1._len_()', 'len(str1)', 'Both are correct', 'None'], ans: 1 },
          { n: 'xx', text: 's=\'a,b,c,d,\'; print(s[1::2]) → output?', marks: 1, options: ['a c', 'bd', 'b,d', 'abcd'], ans: 1 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'Define python. Explain the difference between compiler and interpreter with the help of example.', marks: '4+6' },
          { text: 'Explain the use of indentation. What is M (module)? Describe why strings are immutable.', marks: '4+3+3' },
          { text: 'Explain break and continue statement with example. Write a python program to check whether a number is prime or not.', marks: '4+6' },
          { text: 'What is dictionary? Explain the methods available in dictionary. Differentiate between the tuple and list in python.', marks: '5+5' },
          { text: 'State the purpose of using return statement with example in python function.', marks: 10 },
          { text: 'Explain different types of operators with example of each. Write down the example of importing a module in python.', marks: '5+5' },
          { text: 'What do you mean module and package? Explain the arbitrary arguments associated with function with example. Write down the code to print current date and time.', marks: '4+3+3' },
          { text: 'Describe the different access modes of the files with an example. Discuss the file object methods: read() and write().', marks: '5+5' },
          { text: 'What do you mean MVC framework? Explain each term. Write down the steps of creating Django project and run it.', marks: '4+6' },
          { text: 'What do you mean by required and default argument which can be passed at the time of function call?', marks: 10 }
        ]}
      ]
    },
    {
      id: 'mar2023-cso', title: 'Computer System Organisation', subject: 'Computer System Organization', code: '307/4(N)',
      year: 'Mar 2023', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 of Group A compulsory. Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any twenty)', questions: [
          { n: 'i', text: 'Which of the following is NOT part of the three main components?', marks: 1, options: ['Memory, input/output modules and CPU', 'register', 'Hard disk', 'RAM'], ans: 2 },
          { n: 'ii', text: 'Which computer memory is fastest?', marks: 1, options: ['register', 'Hard disk', 'RAM', 'None'], ans: 0 },
          { n: 'iii', text: 'In the parity generator which logic operator is used to generate the parity bit?', marks: 1, options: ['OR', 'AND', 'NOT', 'XOR'], ans: 3 },
          { n: 'iv', text: 'Which of the following is not a characteristic of RISC?', marks: 1, options: ['One instruction per cycle', 'Large instruction set', 'Simple addressing modes', 'Register-to-register operations'], ans: 1 },
          { n: 'v', text: 'What is computer organization?', marks: 1, options: ['structure and behavior as observed by the user', 'structure of a computer system as observed by the developer', 'structure and behavior as observed by the developer', 'All of the mentioned'], ans: 2 },
          { n: 'vi', text: 'The content of an 8 bit register is initially 10011100; what is the content after an arithmetic shift right?', marks: 1, options: ['11001110', '01001110', '10011100', '00011101'], ans: 0 },
          { n: 'vii', text: 'The performance of cache memory is frequently measured in terms of', marks: 1, options: ['main memory', 'hit ratio', 'CPU cycle', 'Bus speed'], ans: 1 },
          { n: 'viii', text: 'Both CISC and RISC architectures have been developed to reduce the', marks: 1, options: ['Time delay', 'Semantic gap', 'Cost', 'All'], ans: 1 },
          { n: 'ix', text: 'Different types of generating control signals', marks: 1, options: ['Hardwired', 'Micro-instruction', 'Micro-programmed', 'Both Micro-programmed and Hardwired'], ans: 3 },
          { n: 'x', text: 'The small extremely fast RAMs are called', marks: 1, options: ['Heaps', 'Accumulators', 'Stacks', 'Cache'], ans: 3 },
          { n: 'xi', text: 'MAR stands for', marks: 1, options: ['Memory Access Register', 'Memory Address Register', 'Memory Access Reference', 'Memory Address Reference'], ans: 1 },
          { n: 'xii', text: 'In order to read multiple bytes of a row at the same time we make use of', marks: 1, options: ['Memory extension', 'Cache', 'Shift register', 'Latch'], ans: 3 },
          { n: 'xiii', text: 'Cache memory uses', marks: 1, options: ['SRAM', 'DRAM', 'EEPROM', 'EPROM'], ans: 0 },
          { n: 'xiv', text: 'Computer address bus is', marks: 1, options: ['Multidirectional', 'Bidirectional', 'Unidirectional', 'None'], ans: 2 },
          { n: 'xv', text: 'The address in the main memory is known as', marks: 1, options: ['Logical address', 'Physical address', 'Virtual address', 'None'], ans: 1 },
          { n: 'xvi', text: 'Full form of RISC is', marks: 1, options: ['Reduced instruction set computer', 'Reduction instruction set computer', 'Reduced instructor set computer', 'none'], ans: 0 },
          { n: 'xvii', text: 'Which statement is true?', marks: 1, options: ['ROM is a read/write memory', 'PC points to the next instruction to be executed', 'Stack works on the principle of FIFO', 'RAM is a Read/Write memory'], ans: 1 },
          { n: 'xviii', text: 'DMA stands for', marks: 1, options: ['Direct memory adder', 'Direct memory address', 'Direct memory access', 'none'], ans: 2 },
          { n: 'xix', text: 'Full form of MBR', marks: 1, options: ['memory buffer register', 'memory boot register', 'memory buffer reduction', 'none'], ans: 0 },
          { n: 'xx', text: 'IEEE double precision format is', marks: 1, options: ['30 bits', '32 bits', '60 bits', '64 bits'], ans: 3 },
          { n: 'xxi', text: 'Full form of PC is', marks: 1, options: ['progress counter', 'program count', 'program counter', 'none'], ans: 2 },
          { n: 'xxii', text: 'Theoretically maximum speedup that a pipeline can provide depends on the', marks: 1, options: ['number of segments on the pipeline', 'number of Instructions', 'number of address bus', 'none'], ans: 0 },
          { n: 'xxiii', text: 'Which memory is difficult to interface with processor?', marks: 1, options: ['Dynamic memory', 'Static memory', 'both a & b', 'none'], ans: 0 },
          { n: 'xxiv', text: 'An example of direct addressing mode is', marks: 1, options: ['MOV C, B', 'LDA 2021H', 'both a & b', 'none'], ans: 1 },
          { n: 'xxv', text: 'Which mode of DMA is fastest?', marks: 1, options: ['burst mode', 'cycle stealing', 'both', 'None'], ans: 0 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'Draw the Von Neumann basic structure and mark all its components. Write down the IEEE format for single and double precision numbers.', marks: '4+4' },
          { text: 'Write the restoring division process with flowchart and example. Explain the function of BIU & EU.', marks: '5+5' },
          { text: 'What do you mean by hit and miss ratio? A cache access time is 8 ns and main memory access time is 65 ns. If hit ratio is 90%, what is the average memory access time?', marks: '4+6' },
          { text: 'What do you mean by cache memory mapping? Write down the direct cache memory mapping technique and what is its main disadvantage.', marks: '4+6' },
          { text: 'Write the differences between RISC and CISC architecture. Discuss different types of addressing modes with examples.', marks: '4+6' },
          { text: 'Write the different pipeline hazards. Explain the different groups of computers according to Flynn\'s classification.', marks: '4+6' },
          { text: 'Draw the pin diagram of 8086 microprocessor. Explain maximum and minimum mode of 8086 microprocessor.', marks: '5+3' },
          { text: 'Write short notes on any two: (a) TLB (b) DMA (c) Virtual Memory', marks: '4+4' },
          { text: 'What do you mean by micro operation? Explain the functioning procedure of micro-programmed control unit.', marks: '4+6' }
        ]}
      ]
    },
    /* ================= JANUARY 2024 ================= */
    {
      id: 'jan2024-c', title: 'Computer Programming in C', subject: 'Computer Programming in C', code: '307/1(N)',
      year: 'Jan 2024', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 MCQs carry 2 marks each (1 mark for answer + 1 mark for correct explanation). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten, 2 marks each)', questions: [
          { n: 'i', text: 'What will be the default value of a global integer variable?', marks: 2, options: ['0', '1', 'garbage', 'depends on compiler'], ans: 0 },
          { n: 'ii', text: 'Which of the following is not a valid C variable name?', marks: 2, options: ['int number;', 'float rate;', 'int variable count;', 'int $main;'], ans: 3 },
          { n: 'iii', text: 'Which keyword is used to prevent any changes in the variable within a C program?', marks: 2, options: ['immutable', 'mutable', 'const', 'volatile'], ans: 2 },
          { n: 'iv', text: 'What is sizeof(char) in a 32-bit C compiler?', marks: 2, options: ['1 bit', '2 bits', '1 Byte', '2 Bytes'], ans: 2 },
          { n: 'v', text: 'The function strcpy(s1,s2) —', marks: 2, options: ['copies s1 into s2', 'copies s2 into s1', 'append s2 after s1', 'replace s1 with s2'], ans: 1 },
          { n: 'vi', text: 'int i=3; int k=i%−2; printf("%d",k); → output?', marks: 2, options: ['0', '−1', '1', 'compiler error'], ans: 1 },
          { n: 'vii', text: 'int r, x=2; float y=3; r=y%x; printf("%d",r); → ?', marks: 2, options: ['0', '−1', '1', 'compiler error'], ans: 0 },
          { n: 'viii', text: 'int y=99; int y=34; printf("Hi! %d", y); → ?', marks: 2, options: ['Compile time error', 'Hi! 34', 'Hi! 99', 'Hi! garbage'], ans: 0 },
          { n: 'ix', text: 'int y=5*9/3+9; printf("%d",y); → ?', marks: 2, options: ['3', '24', '0', '3.75'], ans: 1 },
          { n: 'x', text: 'if(1 < 2? return 1 : return 2) → what happens?', marks: 2, options: ['returns 1', 'returns 2', 'Varies', 'Compile time error'], ans: 0 },
          { n: 'xi', text: 'int fun(){ return (double)(char)9.0; } — data type returned from fun()?', marks: 2, options: ['char', 'int', 'double', 'float'], ans: 1 },
          { n: 'xii', text: 'x=6; y=x++; — values of x and y?', marks: 2, options: ['x=7, y=6', 'x=6, y=7', 'x=6, y=6', 'x=7, y=7'], ans: 0 },
          { n: 'xiii', text: 'x=6; y=−−x; — values of x and y?', marks: 2, options: ['x=6, y=5', 'x=5, y=6', 'x=5, y=5', 'x=6, y=6'], ans: 2 },
          { n: 'xiv', text: 'The value of −17%5 is', marks: 2, options: ['2', '−2', '3.4', 'none'], ans: 1 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'What is a variable? What are tokens? Explain the different types of user-defined functions.', marks: '4+3+3' },
          { text: 'Write a program to calculate GCD of two numbers. Discuss different storage classes with examples.', marks: '5+5' },
          { text: 'What is a string in C? Discuss any four string handling library functions with example.', marks: '4+6' },
          { text: 'Write a C program to reverse a string without using any string handling library function. Discuss different storage classes with examples.', marks: '4+6' },
          { text: 'Explain with example the use of "address of" and "value of" operator in relation to pointers in C. Write a C program to access a one dimensional array using pointers.', marks: '4+6' },
          { text: 'Differentiate calloc() and malloc(). Explain the differences between recursion and iteration. Write a complete "Hello World" program in C and explain used header files with their purpose.', marks: '4+3+3' },
          { text: 'Write programs to generate Fibonacci series using recursion and loop.', marks: 10 },
          { text: 'Illustrate the use of switch-case with an example program code. Write a program to find all the Armstrong numbers within 100 to 1000.', marks: '5+5' }
        ]}
      ]
    },
    {
      id: 'jan2024-py', title: 'Scripting Languages (Python)', subject: 'Scripting Languages (Python)', code: '307/2(N)',
      year: 'Jan 2024', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 MCQs carry 2 marks each (1 for answer + 1 for explanation). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten, 2 marks each)', questions: [
          { n: 'i', text: 'Which of the following is not a valid way to import a module in Python?', marks: 2, options: ['import module_name', 'from module_name import *', 'include module_name', 'import module_name as alias'], ans: 2 },
          { n: 'ii', text: 'What is the purpose of the "else" statement in an "if-else" construct in Python?', marks: 2, options: ['It defines a second condition to check', 'It defines a loop', 'It specifies the code to execute when the condition in the "if" statement is false', 'It raises an exception'], ans: 2 },
          { n: 'iii', text: 'How do you define a multi-line comment in Python?', marks: 2, options: ['Using the # symbol', 'Using triple-quotes', 'Using // symbol', 'Using /* and */ symbols'], ans: 1 },
          { n: 'iv', text: 'In Python, how do you remove an item from a list by its value?', marks: 2, options: ['Using the pop() method', 'Using the remove() method', 'Using the delete() method', 'Using the discard() method'], ans: 1 },
          { n: 'v', text: 'Output of print(list(range(2, 6)))?', marks: 2, options: ['[2, 3, 4, 5]', '[2, 3, 4, 5, 6]', '[2, 4, 6]', '[2, 5]'], ans: 0 },
          { n: 'vi', text: 'How do you define an empty dictionary in Python?', marks: 2, options: ['empty_dict = {}', 'empty_dict = []', 'empty_dict = ()', 'empty_dict = set()'], ans: 0 },
          { n: 'vii', text: 'How do you check the length of a list in Python?', marks: 2, options: ['list.count()', 'len(list)', 'list.length()', 'list.size()'], ans: 1 },
          { n: 'viii', text: 'How do you create a shallow copy of a list in Python?', marks: 2, options: ['copy.copy() method', 'copy.deepcopy() method', 'list.copy() method', 'Shallow copies cannot be created'], ans: 2 },
          { n: 'ix', text: 'In Python, what does the == operator do?', marks: 2, options: ['Assigns a value to a variable', 'Checks if two values are equal', 'Performs bitwise AND operation', 'Concatenates two strings'], ans: 1 },
          { n: 'x', text: 'What is the main purpose of using functions in Python?', marks: 2, options: ['To create loops', 'To organize code into reusable blocks', 'To define variables', 'To perform arithmetic operations'], ans: 1 },
          { n: 'xi', text: 'Which of the following loops is used to iterate over a sequence (such as a list or string)?', marks: 2, options: ['for loop', 'while loop', 'until loop', 'do-while loop'], ans: 0 },
          { n: 'xii', text: 'What is the correct way to create a list containing numbers from 1 to 5 in Python?', marks: 2, options: ['list = [1, 2, 3, 4, 5]', 'list = (1, 2, 3, 4, 5)', 'list = {1, 2, 3, 4, 5}', 'list = range(1, 6)'], ans: 0 },
          { n: 'xiii', text: 'What is the purpose of the input() function in Python?', marks: 2, options: ['Displays text on the screen', 'Imports external modules', 'Takes user input from the keyboard', 'Generates random numbers'], ans: 2 },
          { n: 'xiv', text: 'What does the import statement do?', marks: 2, options: ['Exports a variable to another module', 'Imports a module or package into the current script', 'Exports a module to another script', 'Defines a new function'], ans: 1 },
          { n: 'xv', text: 'What is the purpose of the join() method when applied to strings?', marks: 2, options: ['Splits a string into a list', 'Checks if two strings are equal', 'Concatenates multiple strings with a specified separator', 'Converts a string to lowercase'], ans: 2 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: '(i) What is the purpose of indentation in Python? (ii) Difference between a list and a tuple? (iii) What is an if statement and how do you use it to make decisions?', marks: '4+3+3' },
          { text: '(i) Explain List slicing with examples. (ii) What is Python Dictionary? Explain with an example.', marks: '5+5' },
          { text: '(i) How is a for loop different from a while loop? (ii) Write a program to get the sum of the digits of a number.', marks: '4+6' },
          { text: 'Write short notes on arguments related to functions with examples: (i) Positional arguments (ii) Default arguments (iii) Variable-length arguments.', marks: '10' },
          { text: '(i) Write different modes for opening a file with examples. (ii) What is pattern matching?', marks: '6+4' },
          { text: '(i) What is MVC? (ii) What is Django and why should you use Django?', marks: '4+6' },
          { text: '(i) Write a program to print elements of a tuple using a for loop. (ii) What is the utility of a pass statement? (iii) What is the utility of the else clause of a for loop?', marks: '4+3+3' },
          { text: '(i) Differentiate between local and global variables with examples. (ii) Show how to pass a list to a function using suitable code.', marks: '5+5' }
        ]}
      ]
    },
    {
      id: 'jan2024-ds', title: 'Data Structures', subject: 'Data Structures', code: '307/3(N)',
      year: 'Jan 2024', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 MCQs carry 2 marks each (1 for answer + 1 for explanation). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten, 2 marks each)', questions: [
          { n: 'i', text: '___ structure is defined as a collection of similar data elements?', marks: 2, options: ['Array', 'Tree', 'Linked Lists', 'Graph'], ans: 0 },
          { n: 'ii', text: 'Which among the following is a LIFO data structure?', marks: 2, options: ['Graph', 'Queue', 'Stack', 'Linked Lists'], ans: 2 },
          { n: 'iii', text: 'Which data structure is used to represent complex relationships between the nodes?', marks: 2, options: ['Graph', 'Tree', 'Array', 'Linked Lists'], ans: 0 },
          { n: 'iv', text: 'Typical time requirement for operation on queues is', marks: 2, options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], ans: 0 },
          { n: 'v', text: 'The depth of root node is', marks: 2, options: ['0', '1', '3', '2'], ans: 0 },
          { n: 'vi', text: 'A binary tree of height h has at least h nodes and at most', marks: 2, options: ['2h nodes', '2^h nodes', '2^(h+1) nodes', '2^h − 1 nodes'], ans: 3 },
          { n: 'vii', text: 'When the left sub-tree is one level higher than the right sub-tree, the balance factor is', marks: 2, options: ['0', '1', '−1', '2'], ans: 1 },
          { n: 'viii', text: 'Total number of nodes at the nth level of a binary tree can be given as', marks: 2, options: ['2ⁿ', '2n', '2ⁿ⁺¹', '2ⁿ−1'], ans: 0 },
          { n: 'ix', text: 'Which type of linked list can have four pointers per node?', marks: 2, options: ['circular doubly linked list', 'multi-linked list', 'header linked list', 'doubly linked list'], ans: 0 },
          { n: 'x', text: 'A graph in which there exists a path between two of its nodes is called', marks: 2, options: ['complete graph', 'connected graph', 'digraph', 'in-directed graph'], ans: 1 },
          { n: 'xi', text: 'The total number of edges containing the node u is called', marks: 2, options: ['in-degree', 'out-degree', 'degree', 'none'], ans: 2 },
          { n: 'xii', text: 'Which type of linked list does not store NULL in the next field?', marks: 2, options: ['singly linked list', 'circular linked list', 'doubly linked list', 'all'], ans: 1 },
          { n: 'xiii', text: 'The circular queue will be full only when', marks: 2, options: ['front=max−1 and rear=max−1', 'front=0 and rear=max−1', 'front=max−1 and rear=0', 'front=0 and rear=0'], ans: 1 },
          { n: 'xiv', text: 'Reverse Polish Notation is the other name of', marks: 2, options: ['infix expression', 'prefix expression', 'postfix expression', 'algebraic expression'], ans: 2 },
          { n: 'xv', text: 'Linked list is used to implement data structures like', marks: 2, options: ['stack', 'tree', 'queue', 'all of these'], ans: 3 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'What do you understand by stack overflow and stack underflow? Differentiate between an array and a stack. Write algorithms for PUSH and POP.', marks: '4+3+3' },
          { text: 'What is a priority queue? Give its applications. Explain the concept of a circular queue. How is it better than a linear queue?', marks: '3+2+3+2' },
          { text: 'Make a comparison between a linked list and a linear array. Which one will you prefer and when? Why is a doubly linked list more useful than a singly linked list? Give the advantages and uses of a circular linked list.', marks: '4+2+2+2' },
          { text: 'Differentiate between an iterative function and a recursive function. Which will you prefer in what circumstances? Convert 10 + ((7−5)+10)/2 into postfix and then evaluate it.', marks: '5+5' },
          { text: 'Specify the use of a header node in a header linked list. Give the linked representation of the polynomial: 3x⁵ + 2x³ − 5x + 2. Explain the difference between a circular linked list and a singly linked list. Which do you prefer and why?', marks: '3+3+2+2' },
          { text: 'What are the two ways of representing binary trees in memory? List all possible non-similar binary trees having four nodes.', marks: '4+6' },
          { text: 'Draw the queue structure in each case when the following operations are performed on an empty queue: i) Add A,B,C,D,E,F ii) Delete two letters iii) Add G iv) Add 4 v) Delete four letters vi) Add M', marks: '10' },
          { text: 'How are graphs represented inside a computer\'s memory? Which method do you prefer and why? Draw a complete undirected graph having five nodes.', marks: '6+4' }
        ]}
      ]
    },
    {
      id: 'jan2024-cso', title: 'Computer System Organization', subject: 'Computer System Organization', code: '307/4(N)',
      year: 'Jan 2024', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 MCQs carry 2 marks each (1 for answer + 1 for explanation). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten, 2 marks each)', questions: [
          { n: 'i', text: 'Von Neumann architecture is based on', marks: 2, options: ['SISD', 'SIMD', 'MISD', 'MIMD'], ans: 0 },
          { n: 'ii', text: 'Example for zero address instructions is', marks: 2, options: ['push', 'load A', 'move R1,A', 'store x'], ans: 0 },
          { n: 'iii', text: 'Full form of TLB?', marks: 2, options: ['Translation Loop Buffer', 'Translation Look-aside Buffer', 'Time Loop Block', 'None'], ans: 1 },
          { n: 'iv', text: 'What is Page Map Table?', marks: 2, options: ['maps the virtual addresses to physical addresses', 'maps physical addresses to virtual addresses', 'maps virtual to Logical addresses', 'All of the above'], ans: 0 },
          { n: 'v', text: 'The result of MOV AL, 65 is to store', marks: 2, options: ['0100 0010 in AL', '42H in AL', '40H in AL', '0100 0001 in AL'], ans: 3 },
          { n: 'vi', text: 'Which of the following is page fault?', marks: 2, options: ['accesses a page of another program', 'accesses a page in main memory', 'error in particular page', 'accesses a page which is not present in main memory'], ans: 3 },
          { n: 'vii', text: 'The two main components of the CPU are', marks: 2, options: ['CU and registers', 'Registers and main memory', 'CU and ALU', 'Registers and ALU'], ans: 2 },
          { n: 'viii', text: 'The term that provides simultaneous data processing tasks are', marks: 2, options: ['parallel processing', 'array Processing', 'vector processing', 'distributed processing'], ans: 0 },
          { n: 'ix', text: 'A 16 x 8 Organisation of memory cells can store up to', marks: 2, options: ['256 bits', '1024 bits', '512 bits', '128 bits'], ans: 3 },
          { n: 'x', text: 'A processor can access a memory location by 32 bits. Total memory size?', marks: 2, options: ['4GB', '4Gb', '2GB', '4MB'], ans: 0 },
          { n: 'xi', text: 'Data transfer from Cache Memory to Processor is', marks: 2, options: ['Word by Word', 'Block by Block', 'Block by Word', 'Word by Block'], ans: 0 },
          { n: 'xii', text: 'In which term the performance of cache memory is measured?', marks: 2, options: ['Chart ratio', 'Hit ratio', 'Cache ratio', 'Data ratio'], ans: 1 },
          { n: 'xiii', text: 'Which is NOT involved in a memory write operation?', marks: 2, options: ['Databus', 'MDR', 'MAR', 'PC'], ans: 3 },
          { n: 'xiv', text: 'Which memory unit communicates directly with the CPU?', marks: 2, options: ['Auxiliary memory', 'Main memory', 'Secondary memory', 'None'], ans: 1 },
          { n: 'xv', text: '2²⁴ logical addresses with 2¹¹ addresses per page — how many pages?', marks: 2, options: ['2³⁵', '2¹³', '2²⁴', '2⁵'], ans: 1 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'Draw the Von Neumann basic structure and mark all its components. Draw and explain the BUS architecture of a digital computer.', marks: '4+4' },
          { text: 'Explain the basic instructions cycle with appropriate diagram. Write the Zero address instructions to evaluate X=(A+B)*(C+D).', marks: '4+4' },
          { text: 'Write the difference between Minimum Mode and Maximum Mode in 8086 Microprocessor. Explain with example any four addressing modes available in 8086.', marks: '4+4' },
          { text: 'Write the different cache mapping techniques and explain it. A cache access time is 8 ns and main memory access time is 80 ns, hit ratio 90% — find average access time.', marks: '4+4' },
          { text: 'Write the difference between CISC & RISC Architecture. Write short notes on any one: (i) DMA (ii) Virtual Memory', marks: '4+4' },
          { text: 'What is biased exponent of floating-point number? Discuss in detail the architecture of 8086 microprocessor along with pin configuration diagram.', marks: '2+6' },
          { text: 'Explain the different groups of computers according to Flynn\'s classification. Write down the IEEE-754 format for single and double Precision numbers?', marks: '4+4' },
          { text: 'Describe the concept of Pipeline and its types. Write the different types of pipeline hazards.', marks: '6+4' }
        ]}
      ]
    },
    {
      id: 'jan2024-algo', title: 'Algorithms', subject: 'Algorithms', code: '307/5(N)',
      year: 'Jan 2024', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 MCQs carry 2 marks each (1 for answer + 1 for explanation). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any ten, 2 marks each)', questions: [
          { n: 'i', text: 'LIFO scheme is used in', marks: 2, options: ['stack', 'queue', 'linked list', 'tree'], ans: 0 },
          { n: 'ii', text: 'Which of the following Sorting algorithms has a Worst-case time complexity of O(n log n)?', marks: 2, options: ['Bubble sort', 'Selection sort', 'Merge sort', 'Insertion sort'], ans: 2 },
          { n: 'iii', text: 'O-notation provides an asymptotic', marks: 2, options: ['upper bound', 'lower bound', 'tight bound', 'none'], ans: 0 },
          { n: 'iv', text: 'Time complexity of worst case of linear search?', marks: 2, options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], ans: 1 },
          { n: 'v', text: 'Which of the following is true?', marks: 2, options: ['Prim\'s algorithm initialises with a vertex', 'Prim\'s algorithm initialises with an edge', 'Prim\'s algorithm initialises with vertex which has smallest edge', 'Prim\'s algorithm initialises with a forest'], ans: 0 },
          { n: 'vi', text: 'Which of the following graphs is a Directed Acyclic Graph? (identify from diagrams)', marks: 2, options: ['Undirected Cyclic Graphs', 'Directed Acyclic Graphs', 'Undirected Acyclic Graphs', 'Directed Cyclic Graphs'], ans: 1 },
          { n: 'vii', text: 'A circuit that does not repeat vertices is called', marks: 2, options: ['cycle', 'path', 'tree', 'directed graph'], ans: 1 },
          { n: 'viii', text: 'What is a hash table?', marks: 2, options: ['A structure that maps values to keys', 'A structure that maps keys to values', 'A structure used for storage', 'A structure used to implement stack and queue'], ans: 1 },
          { n: 'ix', text: 'Dijkstra\'s algorithm is used for finding', marks: 2, options: ['minimum spanning tree', 'shortest path', 'string matching', 'sorted sequence'], ans: 1 },
          { n: 'x', text: 'A graph is called a ___ if it is a connected acyclic graph.', marks: 2, options: ['cyclic graph', 'regular graph', 'tree', 'forest'], ans: 2 },
          { n: 'xi', text: 'A binary tree is balanced if the difference of height between left and right sub-tree is not more than', marks: 2, options: ['0', '1', '2', '3'], ans: 1 },
          { n: 'xii', text: 'Keys 10, 1, 3, 5, 15, 12, 16 inserted into an empty BST in the given order. Number of leaf nodes?', marks: 2, options: ['3', '4', '5', '6'], ans: 1 },
          { n: 'xiii', text: 'What is a Rabin and Karp Algorithm?', marks: 2, options: ['String Matching Algorithm', 'Shortest Path Algorithm', 'Spanning Tree Algorithm', 'Approximation Algorithm'], ans: 0 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'What is Algorithm? Explain the difference between set and multiset. Write the pseudo code of PUSH and POP operation.', marks: '2+2+4+2' },
          { text: 'Write the selection Sort algorithm. Explain the steps of selection sort algorithm using an example. Find the worst-case time complexity of selection sort algorithm.', marks: '4+4+2' },
          { text: 'Write down Prim\'s algorithm for finding minimum spanning tree. Explain the steps of Prim\'s algorithm using an example.', marks: '4+6' },
          { text: 'What is the significance of linear sort algorithm? Explain the limitations of linear sort. Discuss Count Sort with an example.', marks: '3+3+4' },
          { text: 'Write and explain recursive Binary search algorithm. Is binary search useful for an unsorted array? Find Time complexity of Binary search algorithm.', marks: '4+2+4' },
          { text: 'What is Hashing? Describe the uses of Hash Table and Hash Function. Discuss Chaining method as Collision resolving technique.', marks: '2+3+3' },
          { text: 'Write down Bellman-Ford\'s Shortest-Path algorithm. Explain Bellman-Ford algorithm using the following graph.', marks: '4+4' },
          { text: 'Write a pseudocode of Naive String-Matching Algorithm. Compare it with Rabin-Karp.', marks: '6+4' }
        ]}
      ]
    },
    /* ================= MARCH 2024 ================= */
    {
      id: 'mar2024-c', title: 'Computer Programming in C', subject: 'Computer Programming in C', code: 'JOT/A(N)',
      year: 'Mar 2024', fullMarks: 60, time: '2.5 hours',
      instructions: 'Q1 of Group A compulsory (loose script, 30 min). Answer any five questions from Group B.',
      groups: [
        { name: 'Group A — Q1 MCQ (any twenty)', questions: [
          { n: 'i', text: 'Which is the correct way to declare a pointer?', marks: 1, options: ['int_ptr x', 'int *ptr', '*int ptr', 'none'], ans: 1 },
          { n: 'ii', text: 'What is the size of the int data type (in bytes) in C?', marks: 1, options: ['4', '8', '2', '1'], ans: 0 },
          { n: 'iii', text: 'How is an array initialized in C language?', marks: 1, options: ['int a[3] = {1, 2, 3};', 'int a = {1, 2, 3};', 'int a[] = new int[3];', 'int a(3) = [1, 2, 3];'], ans: 0 },
          { n: 'iv', text: 'A function', marks: 1, options: ['may or may not need input data', 'may or may not return a value', 'Both a and b', 'None'], ans: 2 },
          { n: 'v', text: 'How will you print \\n on the screen?', marks: 1, options: ['printf("\\n")', 'echo"\\n"', 'printf(\'\\n\')', 'printf("\\\\n")'], ans: 0 },
          { n: 'vi', text: 'If p is an integer pointer with value 1000, then p+5 will be?', marks: 1, options: ['1020', '1005', '1004', '1010'], ans: 0 },
          { n: 'vii', text: 'Which of the following are not standard header files in C?', marks: 1, options: ['stdio.h', 'stdlib.h', 'conio.h', 'None of the above'], ans: 2 },
          { n: 'viii', text: 'int a[]={1,2,3,4}; sum over loop → printf("%d",sum)?', marks: 1, options: ['1', '4', '20', '10'], ans: 3 },
          { n: 'ix', text: 'int sum = 2+4/2+6*2; printf("%d",sum);', marks: 1, options: ['2', '15', '16', '18'], ans: 1 },
          { n: 'x', text: 'Which of the following is an entry controlled loop?', marks: 1, options: ['while loop', 'for loop', 'do-while loop', 'None'], ans: 2 },
          { n: 'xi', text: 'Which data structure can handle recursion in C?', marks: 1, options: ['Stack', 'Queue', 'Dqueue', 'None'], ans: 0 },
          { n: 'xii', text: 'Which of the following is NOT a storage class?', marks: 1, options: ['static', 'auto', 'register', 'export'], ans: 3 },
          { n: 'xiii', text: 'Who is the father of C language?', marks: 1, options: ['Steve Jobs', 'James Gosling', 'Dennis Ritchie', 'Rasmus Lerdorf'], ans: 2 },
          { n: 'xiv', text: 'Which of the following cannot be a variable name?', marks: 1, options: ['_count', 'int', 'CamelCase', 'export'], ans: 1 },
          { n: 'xv', text: 'int a=5,b; b=a++; printf("%d %d",a,b);', marks: 1, options: ['6 5', '6 6', '5 5', '5 6'], ans: 0 },
          { n: 'xvi', text: 'If x=5 and y=3 then the value of x%y is', marks: 1, options: ['1', '2', '3', 'None'], ans: 1 },
          { n: 'xvii', text: 'If the function returns no value then it is called', marks: 1, options: ['Data type function', 'Calling function', 'Main function', 'Void function'], ans: 3 },
          { n: 'xviii', text: 'In C compiler there are ___ keywords', marks: 1, options: ['30', '32', '31', '37'], ans: 1 },
          { n: 'xix', text: '&& is a/an ___ operator', marks: 1, options: ['arithmetic', 'logical', 'Unary', 'Bitwise AND'], ans: 1 },
          { n: 'xx', text: 'The continue statement cannot be used with', marks: 1, options: ['for', 'switch', 'while', 'all of these'], ans: 1 },
          { n: 'xxi', text: 'Compiler converts the .c file into ___ file', marks: 1, options: ['obj file', 'exe file', 'lib file', 'batch file'], ans: 0 },
          { n: 'xxii', text: '___ keyword used to transfer control from a function back to the calling function', marks: 1, options: ['switch', 'goto', 'go back', 'return'], ans: 3 }
        ]},
        { name: 'Group B — Answer any five', questions: [
          { text: 'Write a program to check whether a number is divisible by 5 and if not print its square. Differentiate entry-controlled and exit-controlled loops.', marks: '4+6' },
          { text: 'Write a program to assign grades: Percentage ≥90 → A, ≥80 → B, ≥70 → C, ≥60 → D, <40 → F (marks of five subjects).', marks: 10 },
          { text: 'What is the use of goto statement? Give suitable example. Print the patterns using nested loops.', marks: '4+6' },
          { text: 'Write a program in C to check whether a given matrix is an identity matrix. What is an array? State advantages of an array.', marks: '5+5' },
          { text: 'Discuss various storage classes used in C. Differentiate between call by value and call by address.', marks: '5+5' },
          { text: 'Explain the following string operations using C: (i) strcmp() (ii) strcat(). Write a C program to convert lowercase string to uppercase and vice versa (do not use string.h).', marks: '4+6' },
          { text: 'Write a program in C to add two numbers using pointers and function. What is pointer? State advantages of using pointer in C.', marks: '5+5' },
          { text: 'Write a program in C to find ASCII value of a character. Write a program in C to find all prime numbers between given interval using functions.', marks: '4+6' },
          { text: 'Explain with example: malloc(), calloc(), realloc(), free().', marks: '8' }
        ]}
      ]
    }
  ]
};
