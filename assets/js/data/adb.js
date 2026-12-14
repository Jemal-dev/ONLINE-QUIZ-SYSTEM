// ===============================
// ADB QUIZ QUESTIONS
// ===============================

const adbQuestions = [

    {
        question: "What does DBMS stand for?",
        answers: [
            "Database Management System",
            "Data Backup Management System",
            "Database Machine System",
            "Data Management Software"
        ],
        correctAnswer: 0
    },

    {
        question: "What is a database?",
        answers: [
            "A collection of related data",
            "A programming language",
            "An operating system",
            "A computer network"
        ],
        correctAnswer: 0
    },

    {
        question: "Which language is commonly used to manage relational databases?",
        answers: [
            "HTML",
            "SQL",
            "CSS",
            "XML"
        ],
        correctAnswer: 1
    },

    {
        question: "What is a transaction in a database?",
        answers: [
            "A sequence of database operations treated as one unit",
            "A type of computer hardware",
            "A programming language",
            "A database table"
        ],
        correctAnswer: 0
    },

    {
        question: "Which property ensures that a transaction is completed entirely or not at all?",
        answers: [
            "Consistency",
            "Isolation",
            "Atomicity",
            "Durability"
        ],
        correctAnswer: 2
    },

    {
        question: "What does ACID stand for?",
        answers: [
            "Atomicity, Consistency, Isolation, Durability",
            "Access, Control, Integrity, Data",
            "Atomicity, Control, Isolation, Database",
            "Access, Consistency, Integrity, Durability"
        ],
        correctAnswer: 0
    },

    {
        question: "What is a deadlock?",
        answers: [
            "A situation where transactions wait for each other indefinitely",
            "A database backup",
            "A type of SQL command",
            "A method of sorting data"
        ],
        correctAnswer: 0
    },

    {
        question: "Which technique can be used to prevent deadlocks?",
        answers: [
            "Wait-die",
            "Binary search",
            "Bubble sort",
            "Indexing"
        ],
        correctAnswer: 0
    },

    {
        question: "What is concurrency control?",
        answers: [
            "Managing simultaneous transactions safely",
            "Creating database tables",
            "Deleting records",
            "Backing up files"
        ],
        correctAnswer: 0
    },

    {
        question: "What is a checkpoint used for in database recovery?",
        answers: [
            "To help reduce recovery time",
            "To create a new database",
            "To delete transactions",
            "To sort records"
        ],
        correctAnswer: 0
    }

];
window.quizData = window.quizData || {};
window.quizData.ADB = adbQuestions;
