const questionData = [
    {
        statement: "What is the capital of India?",
        marks: 10,
        timer: 15,
        options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
        correctOption: 0
    },
    {
        statement: "Which planet is known as the Red Planet?",
        marks: 10,
        timer: 15,
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correctOption: 1
    },
    {
        statement: "Who is known as the Father of the Indian Constitution?",
        marks: 10,
        timer: 15,
        options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B. R. Ambedkar", "Sardar Patel"],
        correctOption: 2
    },
    {
        statement: "What is the national animal of India?",
        marks: 10,
        timer: 15,
        options: ["Lion", "Elephant", "Tiger", "Leopard"],
        correctOption: 2
    },
    {
        statement: "Which gas is most abundant in the Earth’s atmosphere?",
        marks: 10,
        timer: 15,
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correctOption: 2
    },
    {
        statement: "Who invented the telephone?",
        marks: 10,
        timer: 15,
        options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Newton"],
        correctOption: 1
    },
    {
        statement: "Which is the largest ocean in the world?",
        marks: 10,
        timer: 15,
        options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
        correctOption: 2
    },
    {
        statement: "Which country is known as the Land of the Rising Sun?",
        marks: 10,
        timer: 15,
        options: ["China", "Japan", "Thailand", "South Korea"],
        correctOption: 1
    },
    {
        statement: "How many continents are there in the world?",
        marks: 10,
        timer: 15,
        options: ["5", "6", "7", "8"],
        correctOption: 2
    },
    {
        statement: "Which is the smallest prime number?",
        marks: 10,
        timer: 15,
        options: ["0", "1", "2", "3"],
        correctOption: 2
    },
    {
        statement: "Which is the longest river in the world?",
        marks: 10,
        timer: 15,
        options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
        correctOption: 1
    },
    {
        statement: "Who was the first President of India?",
        marks: 10,
        timer: 15,
        options: ["Dr. Rajendra Prasad", "Dr. S. Radhakrishnan", "Jawaharlal Nehru", "Mahatma Gandhi"],
        correctOption: 0
    },
    {
        statement: "Which vitamin is produced when skin is exposed to sunlight?",
        marks: 10,
        timer: 15,
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        correctOption: 3
    },
    {
        statement: "What is the hardest natural substance?",
        marks: 10,
        timer: 15,
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correctOption: 2
    },
    {
        statement: "Which organ purifies blood in the human body?",
        marks: 10,
        timer: 15,
        options: ["Heart", "Lungs", "Kidney", "Liver"],
        correctOption: 2
    },
    {
        statement: "Who wrote the National Anthem of India?",
        marks: 10,
        timer: 15,
        options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Subhash Chandra Bose"],
        correctOption: 1
    },
    {
        statement: "Which is the largest desert in the world?",
        marks: 10,
        timer: 15,
        options: ["Sahara Desert", "Gobi Desert", "Antarctica", "Thar Desert"],
        correctOption: 2
    },
    {
        statement: "Which country gifted the Statue of Liberty to the USA?",
        marks: 10,
        timer: 15,
        options: ["Germany", "France", "Italy", "Spain"],
        correctOption: 1
    },
    {
        statement: "What is the chemical symbol of Gold?",
        marks: 10,
        timer: 15,
        options: ["Go", "Gd", "Au", "Ag"],
        correctOption: 2
    },
    {
        statement: "Which Indian city is known as the Pink City?",
        marks: 10,
        timer: 15,
        options: ["Udaipur", "Jaipur", "Jodhpur", "Bikaner"],
        correctOption: 1
    }
];

// DOM Elements
const qBox = document.getElementById("q-box");
const aBox = document.getElementById("a-box");
const timer = document.getElementById("timer");
const nextBtn = document.getElementById("next");

let intervalId = null;

/* ================== QUESTION ================== */
class Question {
    constructor(statement, marks, time) {
        this.statement = statement;
        this.marks = marks;
        this.time = time;
    }

    startTimer() {
        if (intervalId) clearInterval(intervalId);

        let timeLeft = this.time;

        intervalId = setInterval(() => {
            timeLeft--;

            const min = Math.floor(timeLeft / 60);
            const sec = timeLeft % 60;

            timer.textContent =
                `${min < 10 ? "0" : ""}${min}:${sec < 10 ? "0" : ""}${sec}`;

            if (timeLeft <= 0) {
                clearInterval(intervalId);
                nextBtn.click();
            }
        }, 1000);
    }
}

/* ================== MCQ ================== */
class MCQQuestions extends Question {
    constructor(statement, marks, time, options, correctOption) {
        super(statement, marks, time);
        this.options = options;
        this.correctOption = correctOption;
        this.userAnswer = null;
    }

    validate() {
        return this.userAnswer === this.correctOption;
    }

    display() {
        qBox.textContent = this.statement;
        aBox.innerHTML = "";

        this.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.textContent = option;
            button.classList.add("option");

            button.addEventListener("click", () => {
                document.querySelectorAll(".option").forEach(btn =>
                    btn.classList.remove("selected")
                );
                button.classList.add("selected");
                this.userAnswer = index;
            });

            aBox.appendChild(button);
        });

        this.startTimer();
    }
}

/* ================== QUIZ ================== */
class Quiz {
    constructor(questions) {
        this.questions = questions;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.totalScore = questions.reduce(
            (sum, q) => sum + q.marks,
            0
        );
    }

    start() {
        this.questions[this.currentQuestionIndex].display();
        if (this.questions.length === 1) {
            nextBtn.textContent = "Submit";
        }
    }

    nextQuestion() {
        const currentQ = this.questions[this.currentQuestionIndex];

        if (currentQ.validate()) {
            this.score += currentQ.marks;
        }

        // Last question → Submit
        if (this.currentQuestionIndex === this.questions.length - 1) {
            alert(`Quiz Completed!\nScore: ${this.score} / ${this.totalScore}`);
            return;
        }

        this.currentQuestionIndex++;
        this.questions[this.currentQuestionIndex].display();

        if (this.currentQuestionIndex === this.questions.length - 1) {
            nextBtn.textContent = "Submit";
        }
    }
}

/* ================== INIT ================== */
const questions = questionData.map(q =>
    new MCQQuestions(
        q.statement,
        q.marks,
        q.timer,
        q.options,
        q.correctOption
    )
);

const quiz = new Quiz(questions);
quiz.start();

nextBtn.addEventListener("click", () => quiz.nextQuestion());
