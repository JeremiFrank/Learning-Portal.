// ---------------- Course Data ----------------
const coursesData = {
  "Intro to Programming": {
    topics: [
      "Variables & Data Types",
      "Control Structures",
      "Functions",
      "Arrays & Lists",
      "File I/O"
    ]
  },
  "Web Development": {
    topics: [
      "HTML Basics",
      "CSS Styling",
      "JavaScript Basics",
      "DOM Manipulation",
      "Responsive Design"
    ]
  },
  "Data Structures": {
    topics: [
      "Arrays & Linked Lists",
      "Stacks & Queues",
      "Trees",
      "Graphs",
      "Sorting & Searching"
    ]
  },
  "Database Systems": {
    topics: [
      "Relational Databases",
      "SQL Queries",
      "Normalization",
      "Indexes & Optimization",
      "Transactions"
    ]
  },
  "Machine Learning Basics": {
    topics: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Regression & Classification",
      "Model Evaluation Techniques"
    ]
  }
};

// ---------------- Learning Materials ----------------
const topicResources = {
  "Intro to Programming": [
    { topic: "Variables & Data Types", description: "Learn about integers, strings, booleans, and more." },
    { topic: "Control Structures", description: "Understand if-else, loops, and logic." },
    { topic: "Functions", description: "How to define and call functions." },
    { topic: "Arrays & Lists", description: "Basic data structures to store collections." },
    { topic: "File I/O", description: "Read and write files in C and Python." }
  ],
  "Web Development": [
    { topic: "HTML Basics", description: "Structure web pages using tags and elements." },
    { topic: "CSS Styling", description: "Design layouts, colors, and typography." },
    { topic: "JavaScript Basics", description: "Add interactivity with JS." },
    { topic: "DOM Manipulation", description: "Access and change page content dynamically." },
    { topic: "Responsive Design", description: "Make your website mobile-friendly." }
  ],
  "Data Structures": [
    { topic: "Arrays & Linked Lists", description: "Linear data structures explained." },
    { topic: "Stacks & Queues", description: "Learn LIFO and FIFO structures." },
    { topic: "Trees", description: "Hierarchical data structures." },
    { topic: "Graphs", description: "Nodes and edges representation." },
    { topic: "Sorting & Searching", description: "Algorithms for efficiency." }
  ],
  "Database Systems": [
    { topic: "Relational Databases", description: "Tables, rows, and relationships." },
    { topic: "SQL Queries", description: "SELECT, JOIN, and GROUP BY examples." },
    { topic: "Normalization", description: "Organizing database schemas." },
    { topic: "Indexes & Optimization", description: "Speed up queries." },
    { topic: "Transactions", description: "Ensure data consistency." }
  ],
  "Machine Learning Basics": [
    { topic: "Supervised Learning", description: "Train models using labeled data." },
    { topic: "Unsupervised Learning", description: "Discover hidden patterns in data." },
    { topic: "Regression & Classification", description: "Predict numeric or categorical outputs." },
    { topic: "Model Evaluation Techniques", description: "Accuracy, precision, recall, F1 score, confusion matrix." }
  ]
};

// ---------------- Quizzes ----------------
const courseQuizzes = {
  "Intro to Programming": [
    { q: "Which of these is a correct variable declaration in Python?", options: ["var x = 5", "x = 5", "int x = 5", "let x = 5"], answer: "x = 5" },
    { q: "Which operator is used for exponentiation in Python?", options: ["^", "**", "%", "exp"], answer: "**" },
    { q: "What is immutable?", options: ["List", "Set", "Tuple", "Dictionary"], answer: "Tuple" },
    { q: "How to start a comment in Python?", options: ["//", "#", "/*", "<!--"], answer: "#" },
    { q: "Keyword to define a function?", options: ["def", "function", "fun", "func"], answer: "def" },
    { q: "Method to add an element to a list?", options: ["append()", "add()", "insert()", "push()"], answer: "append()" },
    { q: "Boolean value of 0 in Python?", options: ["True", "False", "0", "None"], answer: "False" },
    { q: "Symbol for floor division?", options: ["/", "//", "%", "**"], answer: "//" },
    { q: "How to import a module?", options: ["include math", "import math", "require math", "#import math"], answer: "import math" },
    { q: "Output of: print(2+3*4)?", options: ["20", "14", "24", "None"], answer: "14" }
  ],
  "Web Development": [
    { q: "What does HTML stand for?", options: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlink Text Mark Language", "Hyperlink Text Markup Link"], answer: "HyperText Markup Language" },
    { q: "Tag used for links?", options: ["<link>", "<a>", "<href>", "<url>"], answer: "<a>" },
    { q: "CSS property to change text color?", options: ["font-color", "text-color", "color", "fgcolor"], answer: "color" },
    { q: "Write a comment in HTML?", options: ["<!-- -->", "//", "/* */", "#"], answer: "<!-- -->" },
    { q: "Event on element click?", options: ["onchange", "onclick", "onmouse", "onhover"], answer: "onclick" },
    { q: "Declare JavaScript variable?", options: ["let x;", "int x;", "var x;", "both A and C"], answer: "both A and C" },
    { q: "Method to add text to HTML body?", options: ["document.write()", "console.log()", "print()", "window.write()"], answer: "document.write()" },
    { q: "CSS property for spacing?", options: ["padding", "spacing", "margin", "gap"], answer: "margin" },
    { q: "DOM stands for?", options: ["Document Object Model", "Data Object Model", "Display Object Method", "Document Order Model"], answer: "Document Object Model" },
    { q: "Tag for unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: "<ul>" }
  ],
  "Data Structures": [
    { q: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
    { q: "Which data structure uses LIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Stack" },
    { q: "Which traversal is used in trees?", options: ["DFS", "BFS", "Both", "None"], answer: "Both" },
    { q: "Which sorting is fastest on average?", options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Selection Sort"], answer: "Quick Sort" },
    { q: "Which is a non-linear data structure?", options: ["Array", "Linked List", "Tree", "Queue"], answer: "Tree" },
    { q: "Remove top element in a stack?", options: ["pop()", "remove()", "delete()", "shift()"], answer: "pop()" },
    { q: "Algorithm for shortest path in graph?", options: ["DFS", "BFS", "Dijkstra", "Kruskal"], answer: "Dijkstra" },
    { q: "Hash table operation?", options: ["Insert", "Delete", "Update", "All"], answer: "All" },
    { q: "Data structure for recursion?", options: ["Queue", "Stack", "Tree", "Graph"], answer: "Stack" },
    { q: "Structure storing key-value pairs?", options: ["Array", "Object", "Set", "Graph"], answer: "Object" }
  ],
  "Database Systems": [
    { q: "SQL stands for?", options: ["Structured Query Language", "Simple Query Language", "Structured Question Language", "Sequential Query List"], answer: "Structured Query Language" },
    { q: "Command to retrieve data?", options: ["SELECT", "GET", "FETCH", "RETRIEVE"], answer: "SELECT" },
    { q: "Clause to filter results?", options: ["WHERE", "HAVING", "FILTER", "CONDITION"], answer: "WHERE" },
    { q: "Command to remove a table?", options: ["DROP", "DELETE", "REMOVE", "CLEAR"], answer: "DROP" },
    { q: "Keyword to prevent duplicates?", options: ["DISTINCT", "UNIQUE", "PRIMARY", "FOREIGN"], answer: "DISTINCT" },
    { q: "Keyword to combine tables?", options: ["JOIN", "MERGE", "UNITE", "CONNECT"], answer: "JOIN" },
    { q: "Command to update data?", options: ["UPDATE", "SET", "MODIFY", "CHANGE"], answer: "UPDATE" },
    { q: "Command to insert data?", options: ["INSERT", "ADD", "INTO", "PUT"], answer: "INSERT" },
    { q: "Retrieve sorted results?", options: ["ORDER BY", "SORT", "GROUP BY", "ARRANGE"], answer: "ORDER BY" },
    { q: "Limit number of rows?", options: ["LIMIT", "TOP", "ROWNUM", "MAX"], answer: "LIMIT" }
  ],
  "Machine Learning Basics": [
    { q: "Supervised learning uses?", options: ["Labeled data", "Unlabeled data", "No data"], answer: "Labeled data" },
    { q: "Unsupervised learning uses?", options: ["Labeled data", "Unlabeled data", "No data"], answer: "Unlabeled data" },
    { q: "Regression predicts?", options: ["Continuous values", "Categories", "Both"], answer: "Continuous values" },
    { q: "Classification predicts?", options: ["Continuous values", "Categories", "Both"], answer: "Categories" },
    { q: "Evaluation metrics include?", options: ["Accuracy, Precision, Recall", "Sum, Mean, Mode", "Addition"], answer: "Accuracy, Precision, Recall" },
    { q: "Decision Tree is for?", options: ["Regression", "Classification", "Both"], answer: "Both" },
    { q: "K-means is for?", options: ["Clustering", "Regression", "Classification"], answer: "Clustering" },
    { q: "Confusion matrix shows?", options: ["Errors vs Predictions", "True/False only", "Labels only"], answer: "Errors vs Predictions" },
    { q: "Precision measures?", options: ["Correct Positive Predictions", "All Predictions", "Errors"], answer: "Correct Positive Predictions" }
  ]
};

// ---------------- Enrollment ----------------
let enrolledCourses = [];

function enrollCourse(courseName) {
  if (!enrolledCourses.includes(courseName)) {
    enrolledCourses.push(courseName);
    alert(`${courseName} enrolled successfully!`);
    updateDashboard();
  } else {
    alert(`${courseName} is already enrolled.`);
  }
}

// ---------------- Dashboard ----------------
function updateDashboard() {
  const dashboardCourses = document.getElementById('dashboard-courses');
  const noEnrollText = document.getElementById('no-enroll-text');
  if (!dashboardCourses) return;

  dashboardCourses.innerHTML = '';
  if (enrolledCourses.length === 0) {
    noEnrollText.style.display = 'block';
    return;
  }
  noEnrollText.style.display = 'none';

  enrolledCourses.forEach(course => {
    const div = document.createElement('div');
    div.className = 'course-card';
    div.innerHTML = `
      <h3>${course}</h3>
      <button onclick="startQuiz('${course}')">Go to Quiz</button>
      <button onclick="showMaterials('${course}')">View Materials</button>
    `;
    dashboardCourses.appendChild(div);
  });
}

// ---------------- Materials ----------------
function showMaterials(courseName) {
  const materialsList = document.getElementById('materials-list');
  const noMaterialText = document.getElementById('no-material-text');
  if (!materialsList) return;

  materialsList.innerHTML = '';
  if (!topicResources[courseName]) {
    noMaterialText.style.display = 'block';
    return;
  }
  noMaterialText.style.display = 'none';

  topicResources[courseName].forEach(item => {
    const div = document.createElement('div');
    div.className = 'course-card';
    div.innerHTML = `
      <h3>${item.topic}</h3>
      <p>${item.description}</p>
      <button onclick="window.open('https://www.youtube.com/results?search_query=${encodeURIComponent(item.topic)}', '_blank')">Watch Tutorial</button>
    `;
    materialsList.appendChild(div);
  });
}

// ---------------- Quizzes ----------------
let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

function startQuiz(courseName) {
  currentQuiz = courseQuizzes[courseName];
  if (!currentQuiz) return alert("No quiz available for this course.");

  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];

  document.getElementById('quiz-title').innerText = `${courseName} Quiz`;
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('quiz-result').innerText = '';
  showQuestion();
}

function showQuestion() {
  const q = currentQuiz[currentQuestionIndex];
  document.getElementById('quiz-question').innerText = `${currentQuestionIndex + 1}. ${q.q}`;
  const optionsDiv = document.getElementById('quiz-options');
  optionsDiv.innerHTML = '';
  q.options.forEach(option => {
    const btn = document.createElement('button');
    btn.innerText = option;
    btn.onclick = () => checkAnswer(option);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = currentQuiz[currentQuestionIndex].answer;
  userAnswers.push({question: currentQuiz[currentQuestionIndex].q, selected, correct});
  if (selected.toLowerCase() === correct.toLowerCase()) score++;
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuiz.length) showQuestion();
  else finishQuiz();
}

function finishQuiz() {
  document.getElementById('quiz-container').style.display = 'none';
  let resultText = `Quiz Finished! You scored ${score} out of ${currentQuiz.length}\n\nReview Answers:\n`;
  userAnswers.forEach((ans, i) => {
    resultText += `${i + 1}. ${ans.question}\nYour answer: ${ans.selected} | Correct: ${ans.correct}\n\n`;
  });
  document.getElementById('quiz-result').innerText = resultText;
}

// ---------------- Login/Register ----------------
function registerUser(e) {
  e.preventDefault();
  alert('Account created successfully! Please login.');
  window.location.href = 'login.html';
}

function loginUser(e) {
  e.preventDefault();
  alert('Login successful! Redirecting to dashboard.');
  window.location.href = 'dashboard.html';
}

// ---------------- Contact ----------------
function sendMessage(e) {
  e.preventDefault();
  alert('Message sent successfully! Thank you for contacting us.');
}

// Run dashboard population
document.addEventListener('DOMContentLoaded', updateDashboard);
