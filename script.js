 // ===============================
// GET STUDENT INFORMATION
// ===============================

const studentName =
    localStorage.getItem("studentName");

const subject =
    localStorage.getItem("subject");


// ===============================
// HOME PAGE
// ===============================

const startButton =
    document.getElementById("startButton");

if (startButton) {

    startButton.addEventListener(
        "click",
        function () {

            const nameInput =
                document.getElementById("studentName");

            const subjectInput =
                document.getElementById("subject");

            const name =
                nameInput.value.trim();

            const selectedSubject =
                subjectInput.value;


            // Check name
            if (name === "") {

                alert(
                    "Please enter your name."
                );

                return;
            }


            // Check subject
            if (selectedSubject === "") {

                alert(
                    "Please select a subject."
                );

                return;
            }


            // Save student information
            localStorage.setItem(
                "studentName",
                name
            );

            localStorage.setItem(
                "subject",
                selectedSubject
            );


            // ===============================
            // OPEN SELECTED QUIZ
            // ===============================

            const selectedSubjectUpper =
                selectedSubject
                    .trim()
                    .toUpperCase();


            // DSA
            if (
                selectedSubjectUpper ===
                "DSA"
            ) {

                localStorage.setItem(
                    "subject",
                    "DSA"
                );

                window.location.href =
                    "quiz.html";


            // ADB
            } else if (
                selectedSubjectUpper ===
                "ADB"
            ) {

                localStorage.setItem(
                    "subject",
                    "ADB"
                );

                window.location.href =
                    "adb-quiz.html";


            // COA
            } else if (
                selectedSubjectUpper ===
                "COA"
            ) {

                localStorage.setItem(
                    "subject",
                    "COA"
                );

                window.location.href =
                    "coa-quiz.html";


            // Invalid subject
            } else {

                alert(
                    "Please select a valid subject."
                );
            }

        }
    );
}


// ===============================
// DSA QUESTIONS
// ===============================

const questions = [

    {
        question:
            "What is a data structure?",

        answers: [
            "A programming language",
            "A way of organizing and storing data",
            "A computer hardware device",
            "An operating system"
        ],

        correctAnswer: 1
    },


    {
        question:
            "Which data structure follows LIFO?",

        answers: [
            "Queue",
            "Array",
            "Stack",
            "Linked List"
        ],

        correctAnswer: 2
    },


    {
        question:
            "Which data structure follows FIFO?",

        answers: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],

        correctAnswer: 1
    },


    {
        question:
            "Which search algorithm requires a sorted array?",

        answers: [
            "Linear Search",
            "Binary Search",
            "Depth First Search",
            "Breadth First Search"
        ],

        correctAnswer: 1
    },


    {
        question:
            "What is the worst-case time complexity of Linear Search?",
               answers: [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
        ],

        correctAnswer: 2
    },


    {
        question:
            "Which sorting algorithm repeatedly swaps adjacent elements?",

        answers: [
            "Selection Sort",
            "Bubble Sort",
            "Merge Sort",
            "Quick Sort"
        ],

        correctAnswer: 1
    },


    {
        question:
            "Which data structure is used for function calls?",

        answers: [
            "Queue",
            "Stack",
            "Array",
            "Graph"
        ],

        correctAnswer: 1
    },


    {
        question:
            "What is the average time complexity of Binary Search?",

        answers: [
            "O(n)",
            "O(n²)",
            "O(log n)",
            "O(1)"
        ],

        correctAnswer: 2
    },


    {
        question:
            "Which data structure consists of nodes connected by edges?",

        answers: [
            "Array",
            "Stack",
            "Graph",
            "Queue"
        ],

        correctAnswer: 2
    },


    {
        question:
            "Which sorting algorithm uses a divide-and-conquer approach?",

        answers: [
            "Bubble Sort",
            "Selection Sort",
            "Merge Sort",
            "Linear Search"
        ],

        correctAnswer: 2
    }

];


// ===============================
// QUIZ PAGE
// ===============================

const questionElement =
    document.getElementById("question");


// ===============================
// CHECK QUIZ TYPE
// ===============================

const isADBQuiz =
    window.location.pathname.includes(
        "adb-quiz.html"
    );


const isDSAQuiz =
    window.location.pathname.includes(
        "quiz.html"
    ) &&
    !isADBQuiz;


const isCOAQuiz =
    window.location.pathname.includes(
        "coa-quiz.html"
    );


 // ===============================
// DSA QUIZ PAGE
// ===============================

if (questionElement && isDSAQuiz) {

    const studentDisplay =
        document.getElementById("studentDisplay");

    const subjectDisplay =
        document.getElementById("subjectDisplay");

    const questionNumber =
        document.getElementById("questionNumber");

    const answerButtons =
        document.querySelectorAll(".answer");

    const nextButton =
        document.getElementById("nextButton");


    // Display student
    studentDisplay.textContent =
        "Student: " +
        localStorage.getItem("studentName");


    // Display subject
    subjectDisplay.textContent =
        "Subject: DSA";


    // Current question
    let currentQuestion = 0;


    // Score
    let score = 0;


    // Answer status
    let answered = false;


    // ===============================
    // SHOW QUESTION
    // ===============================

    function showQuestion() {

        const current =
            questions[currentQuestion];


        questionElement.textContent =
            current.question;


        questionNumber.textContent =
            "Question " +
            (currentQuestion + 1) +
            " of " +
            questions.length;


        answerButtons.forEach(
            function (button, index) {

                button.textContent =
                    current.answers[index];


                // Reset button
                button.style.backgroundColor =
                    "";

                button.style.color =
                    "";


                // Answer button
                button.onclick =
                    function () {

                        // Prevent multiple answers
                        if (answered === true) {
                            return;
                        }


                        // Mark as answered
                        answered = true;


                        // Check answer
                        if (
                            index ===
                            current.correctAnswer
                        ) {

                            // Correct
                            button.style.backgroundColor =
                                "green";

                            button.style.color =
                                "white";

                            score++;


                        } else {

                            // Wrong
                            button.style.backgroundColor =
                                "red";

                            button.style.color =
                                "white";


                            // Show correct answer
                            answerButtons[
                                current.correctAnswer
                            ].style.backgroundColor =
                                "green";


                            answerButtons[
                                current.correctAnswer
                            ].style.color =
                                "white";
                        }

                    };

            }
        );

    }


    // ===============================
    // SHOW FIRST QUESTION
    // ===============================

    showQuestion();


    // ===============================
    // NEXT BUTTON
    // ===============================

    nextButton.onclick =
        function () {

            // Check answer
            if (answered === false) {

                alert(
                    "Please select an answer first."
                );

                return;
            }


            // Move to next question
            currentQuestion++;


            // ===============================
            // QUIZ FINISHED
            // ===============================

            if (
                currentQuestion >=
                questions.length
            ) {

                // Save score
                localStorage.setItem(
                    "score",
                    score
                );
           // Save total questions
                localStorage.setItem(
                    "totalQuestions",
                    questions.length
                );


                // Save subject
                localStorage.setItem(
                    "subject",
                    "DSA"
                );


                // Open result
                window.location.href =
                    "result.html";

                return;
            }


            // Reset answer status
            answered = false;


            // Show next question
            showQuestion();

        };

}


// ===============================
// ADB QUIZ PAGE
// ===============================

if (
    questionElement &&
    isADBQuiz
) {

    const studentDisplay =
        document.getElementById(
            "studentDisplay"
        );

    const subjectDisplay =
        document.getElementById(
            "subjectDisplay"
        );

    const questionNumber =
        document.getElementById(
            "questionNumber"
        );

    const answerButtons =
        document.querySelectorAll(
            ".answer"
        );

    const nextButton =
        document.getElementById(
            "nextButton"
        );


    studentDisplay.textContent =
        "Student: " +
        localStorage.getItem(
            "studentName"
        );


    subjectDisplay.textContent =
        "Subject: ADB";


    let currentQuestion = 0;

    let score = 0;

    let answered = false;


    function showADBQuestion() {

        const current =
            adbQuestions[currentQuestion];


        questionElement.textContent =
            current.question;


        questionNumber.textContent =
            "Question " +
            (currentQuestion + 1) +
            " of " +
            adbQuestions.length;


        answerButtons.forEach(
            function (
                button,
                index
            ) {

                button.textContent =
                    current.answers[index];

                button.style.backgroundColor =
                    "";

                button.style.color =
                    "";


                button.onclick =
                    function () {

                        if (answered) {
                            return;
                        }


                        answered = true;


                        if (
                            index ===
                            current.correctAnswer
                        ) {

                            button.style.backgroundColor =
                                "green";

                            button.style.color =
                                "white";

                            score++;


                        } else {

                            button.style.backgroundColor =
                                "red";

                            button.style.color =
                                "white";
                                answerButtons[
                                current.correctAnswer
                            ].style.backgroundColor =
                                "green";


                            answerButtons[
                                current.correctAnswer
                            ].style.color =
                                "white";
                        }

                    };

            }
        );

    }


    showADBQuestion();


    nextButton.addEventListener(
        "click",
        function () {

            if (!answered) {

                alert(
                    "Please select an answer first."
                );

                return;
            }


            currentQuestion++;


            if (
                currentQuestion >=
                adbQuestions.length
            ) {

                localStorage.setItem(
                    "score",
                    score
                );


                localStorage.setItem(
                    "totalQuestions",
                    adbQuestions.length
                );


                localStorage.setItem(
                    "subject",
                    "ADB"
                );


                window.location.href =
                    "result.html";

                return;
            }


            answered = false;

            showADBQuestion();

        }
    );

}


 // ===============================
// COA QUIZ PAGE
// ===============================

if (questionElement && isCOAQuiz) {

    const studentDisplay =
        document.getElementById("studentDisplay");

    const subjectDisplay =
        document.getElementById("subjectDisplay");

    const questionNumber =
        document.getElementById("questionNumber");

    const answerButtons =
        document.querySelectorAll(".answer");

    const nextButton =
        document.getElementById("nextButton");


    // Display student
    studentDisplay.textContent =
        "Student: " +
        localStorage.getItem("studentName");


    // Display subject
    subjectDisplay.textContent =
        "Subject: COA";


    let currentQuestion = 0;

    let score = 0;

    let answered = false;


    // ===============================
    // SHOW COA QUESTION
    // ===============================

    function showCOAQuestion() {

        const current =
            coaQuestions[currentQuestion];


        questionElement.textContent =
            current.question;


        questionNumber.textContent =
            "Question " +
            (currentQuestion + 1) +
            " of " +
            coaQuestions.length;


        answerButtons.forEach(
            function (button, index) {

                button.textContent =
                    current.answers[index];


                // Reset button
                button.style.backgroundColor =
                    "";

                button.style.color =
                    "";


                // Answer button
                button.onclick =
                    function () {

                        if (answered === true) {
                            return;
                        }


                        // Mark as answered
                        answered = true;


                        // Check answer
                        if (
                            index ===
                            current.correctAnswer
                        ) {

                            // Correct answer
                            button.style.backgroundColor =
                                "green";

                            button.style.color =
                                "white";

                            score++;


                        } else {

                            // Wrong answer
                            button.style.backgroundColor =
                                "red";

                            button.style.color =
                                "white";


                            // Show correct answer
                            answerButtons[
                                current.correctAnswer
                            ].style.backgroundColor =
                                "green";

                            answerButtons[
                                current.correctAnswer
                            ].style.color =
                                "white";
                        }

                    };

            }
        );

    }


    // ===============================
    // SHOW FIRST QUESTION
    // ===============================

    showCOAQuestion();


    // ===============================
    // NEXT BUTTON
    // ===============================

    nextButton.onclick =
        function () {

            if (answered === false) {

                alert(
                    "Please select an answer first."
                );

                return;
            }


            // Move to next question
            currentQuestion++;


            // ===============================
            // CHECK IF FINISHED
            // ===============================

            if (
                currentQuestion >=
                coaQuestions.length
            ) {

                localStorage.setItem(
                    "score",
                    score
                );

                localStorage.setItem(
                    "totalQuestions",
                    coaQuestions.length
                );
              localStorage.setItem(
                    "subject",
                    "COA"
                );


                window.location.href =
                    "result.html";

                return;
            }


            // Reset answer
            answered = false;


            // Show next question
            showCOAQuestion();

        };

}

// ===============================
// RESULT PAGE
// ===============================

const resultScore =
    document.getElementById("resultScore");

if (resultScore) {

    const resultStudent =
        document.getElementById("resultStudent");

    const resultSubject =
        document.getElementById("resultSubject");

    const resultPercentage =
        document.getElementById("resultPercentage");

    const resultMessage =
        document.getElementById("resultMessage");


    // Get saved information
    const savedName =
        localStorage.getItem("studentName");

    const savedSubject =
        localStorage.getItem("subject");

    const savedScore =
        Number(
            localStorage.getItem("score")
        );

    const totalQuestions =
        Number(
            localStorage.getItem("totalQuestions")
        );


    // Calculate percentage
    const percentage =
        totalQuestions > 0
            ? (savedScore / totalQuestions) * 100
            : 0;


    // Display student
    resultStudent.textContent =
        "Student: " + savedName;


    // Display subject
    resultSubject.textContent =
        "Subject: " + savedSubject;


    // Display score
    resultScore.textContent =
        "Score: " +
        savedScore +
        " / " +
        totalQuestions;


    // Display percentage
    resultPercentage.textContent =
        "Percentage: " +
        percentage.toFixed(1) +
        "%";


    // Display message
    if (percentage >= 50) {

        resultMessage.textContent =
            "Congratulations! You passed the quiz. 🎉";

    } else {

        resultMessage.textContent =
            "You did not pass this time. Keep studying and try again!";
    }
}


// ===============================
// RESULT PAGE BUTTONS
// ===============================

const homeButton =
    document.getElementById("homeButton");

const tryAgainButton =
    document.getElementById("tryAgainButton");


// ===============================
// HOME BUTTON
// ===============================

if (homeButton) {

    homeButton.onclick =
        function () {

            window.location.href =
                "index.html";

        };
}


// ===============================
// TRY AGAIN BUTTON
// ===============================

if (tryAgainButton) {

    tryAgainButton.onclick =
        function () {

            const savedSubject =
                localStorage.getItem("subject");


            if (savedSubject === "ADB") {

                window.location.href =
                    "adb-quiz.html";

            } else if (
                savedSubject === "COA"
            ) {

                window.location.href =
                    "coa-quiz.html";

            } else {

                window.location.href =
                    "quiz.html";
            }

        };
}