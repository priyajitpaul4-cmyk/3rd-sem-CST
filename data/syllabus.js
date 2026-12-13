/* 3rd Semester — WBSCTE Diploma in CST/CSE/CSWT/IT (Revised 2022)
   Structure transcribed from official syllabus PDF */
window.SYLLABUS = {
  board: "West Bengal State Council of Technical & Vocational Education and Skill Development (Technical Education Division)",
  program: "Diploma in Computer Science & Technology (CST), CSE, CSWT & IT",
  part: "Part-II — 3rd Semester (Revised 2022)",
  totalCredits: 21,
  durationWeeks: 15,
  courses: [
    { code:"CST201", title:"Computer Programming", fullTitle:"Computer Programming in C", L:2,T:0,P:0, credits:2, hours:30, category:"Program Core", theory:"2 hrs/week", assessment:"CIA 20 + Attendance 10 + Viva/Assignment 10 + ESE 60" },
    { code:"CST203", title:"Scripting Languages (Python)", fullTitle:"Scripting Languages (Python)", L:2,T:0,P:0, credits:2, hours:30, category:"Program Core", theory:"2 hrs/week", assessment:"CIA 20 + Attendance 10 + Viva/Assignment 10 + ESE 60" },
    { code:"CST205", title:"Data Structures", fullTitle:"Data Structures", L:2,T:1,P:0, credits:3, hours:45, category:"Program Core", theory:"3 hrs/week + 1 tutorial", assessment:"CIA 20 + Attendance 10 + Viva/Assignment 10 + ESE 60" },
    { code:"CST207", title:"Computer System Organization", fullTitle:"Computer System Organization", L:3,T:1,P:0, credits:4, hours:60, category:"Program Core", theory:"3 hrs/week + 1 tutorial", assessment:"CIA 20 + Attendance 10 + Viva/Assignment 10 + ESE 60" },
    { code:"CST209", title:"Algorithms", fullTitle:"Algorithms", L:3,T:1,P:0, credits:4, hours:60, category:"Program Core", theory:"3 hrs/week + 1 tutorial", assessment:"CIA 20 + Attendance 10 + Viva/Assignment 10 + ESE 60" },
    { code:"COPC211", title:"Computer Programming Lab", fullTitle:"Computer Programming Lab in C", L:0,T:0,P:2, credits:1, hours:30, category:"Program Core (Lab)", theory:"2 hrs/week lab", assessment:"CIA 60 + External 40" },
    { code:"CST213", title:"Scripting Languages Lab", fullTitle:"Scripting Languages Lab", L:0,T:0,P:4, credits:2, hours:60, category:"Program Core (Lab)", theory:"4 hrs/week lab", assessment:"CIA 60 (Assignment 20, Class perf 20, Viva 10, Attendance 10) + External 40" },
    { code:"CST215", title:"Data Structures Lab", fullTitle:"Data Structures Lab", L:0,T:0,P:4, credits:2, hours:60, category:"Program Core (Lab)", theory:"4 hrs/week lab", assessment:"CIA 40 + Attendance/Assignment/Quiz 20 + ESE 40" },
    { code:"SI201", title:"Summer Internship-I", fullTitle:"Summer Internship-I (4 weeks after 2nd Sem)", L:0,T:0,P:0, credits:1, hours:"—", category:"Internship", theory:"Report-based evaluation", assessment:"Report submission & evaluation" }
  ],
  /* Theory ESE question pattern (common pattern of the board) */
  examPattern: {
    title: "End Semester Examination (ESE) — Theory Pattern",
    fullMarks: 60,
    rows: [
      { type:"MCQ (1 mark)", set:15, answer:10, marks:10 },
      { type:"Fill in the blanks (1 mark)", set:15, answer:10, marks:10 },
      { type:"Short answer (1 mark)", set:15, answer:10, marks:10 },
      { type:"Subjective (2 marks)", set:10, answer:6, marks:12 },
      { type:"Subjective (6 marks)", set:"9 (3 each from 3 modules)", answer:3, marks:18 },
      { type:"TOTAL", set:"—", answer:"—", marks:60 }
    ],
    note: "Internal assessment (20) + Attendance (10) + Viva/Presentation/Assignment/Quiz (10) + ESE (60) = 100 marks per theory subject."
  },
  modules: {
    A: "Module A — Foundation / basics",
    B: "Module B — Intermediate / core applications",
    C: "Module C — Advanced / applied"
  }
};
