
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "What is the full form of CPU?",
        answer: "central processing unit"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer!");
        } else {
            alert("Wrong Answer! Correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Score: " +
        score + " out of " + quizQuestions.length);
}

runQuiz();
