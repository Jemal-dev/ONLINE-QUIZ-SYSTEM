const coaQuestions = [

    {
        question: "What does CPU stand for?",
        answers: [
            "Central Processing Unit",
            "Computer Processing Utility",
            "Central Program Unit",
            "Computer Program Utility"
        ],
        correctAnswer: 0
    },

    {
        question: "Which register holds the instruction currently being executed?",
        answers: [
            "PC",
            "IR",
            "AR",
            "DR"
        ],
        correctAnswer: 1
    },

    {
        question: "What is the function of the Program Counter (PC)?",
        answers: [
            "Stores the current data",
            "Stores the address of the next instruction",
            "Stores the current instruction",
            "Stores input data"
        ],
        correctAnswer: 1
    },

    {
        question: "What does ALU stand for?",
        answers: [
            "Arithmetic Logic Unit",
            "Advanced Logic Utility",
            "Arithmetic Loading Unit",
            "Automatic Logic Unit"
        ],
        correctAnswer: 0
    },

    {
        question: "Which register stores the instruction address?",
        answers: [
            "IR",
            "AR",
            "AC",
            "INPR"
        ],
        correctAnswer: 1
    },

    {
        question: "What is the main function of the Accumulator (AC)?",
        answers: [
            "Store intermediate arithmetic and logic results",
            "Store the next instruction address",
            "Receive input from the keyboard",
            "Store output only"
        ],
        correctAnswer: 0
    },

    {
        question: "What does IR stand for?",
        answers: [
            "Input Register",
            "Instruction Register",
            "Index Register",
            "Internal Register"
        ],
        correctAnswer: 1
    },

    {
        question: "Which register is used to receive input from an input device?",
        answers: [
            "OUTR",
            "TR",
            "INPR",
            "DR"
        ],
        correctAnswer: 2
    },

    {
        question: "Which register holds data that is transferred to an output device?",
        answers: [
            "INPR",
            "OUTR",
            "AR",
            "PC"
        ],
        correctAnswer: 1
    },

    {
        question: "What is the main purpose of the Control Unit?",
        answers: [
            "Perform arithmetic operations",
            "Store permanent data",
            "Direct and coordinate CPU operations",
            "Store user files"
        ],
        correctAnswer: 2
    }

];
window.quizData = window.quizData || {};
window.quizData.COA = coaQuestions;
