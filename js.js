const questions = [
    {
        question: "What is the best way to cheer up your best friend on a bad day?",
        answers: [
            {text: "Send them a funny meme", correct: false},
            {text: "Spend time talking to them", correct: true},
            {text: "Buy them their favorite food", correct: false},
            {text: "Give them space", correct: false},
        ]
    },
    {
        question: "What do you think makes us such good friends?",
        answers: [
            {text: "Trust and understanding", correct: true},
            {text: "Sharing secrets with others", correct: false},
            {text: "Avoiding communication", correct: false},
            {text: "Frequent arguments", correct: false},
        ]
    },
    {
        question: "What is something most best friends enjoy doing together?",
        answers: [
            {text: "Sharing personal achievements", correct: false},
            {text: "Ignoring each other", correct: false},
            {text: "Planning trips", correct: true},
            {text: "Competing against each other", correct: false},
        ]
    },
    {
        question: "What is the most common way to remember a best friend’s birthday?",
        answers: [
            {text: "Social media notifications", correct: false},
            {text: "Asking someone else", correct: false},
            {text: "A personal reminder", correct: true},
            {text: "Forgetting and apologizing later", correct: false},
        ]
    },
    {
        question: "How do best friends usually solve misunderstandings?",
        answers: [
            {text: "By ignoring each other", correct: false},
            {text: "Through open communication", correct: true},
            {text: "By blaming each other", correct: false},
            {text: "Letting someone else mediate", correct: false},
        ]
    },
    {
        question: "What is a sign of a true best friend?",
        answers: [
            {text: "They always agree with you", correct: false},
            {text: "They never say no", correct: false},
            {text: "They keep secrets from you", correct: false},
            {text: "They correct you when you’re wrong", correct: true},
        ]
    },
    {
        question: "What’s the best gift to give your best friend?",
        answers: [
            {text: "Something expensive", correct: false},
            {text: "Something meaningful", correct: true},
            {text: "Something trendy", correct: false},
            {text: "Something random", correct: false},
        ]
    },
    {
        question: "What’s the most important thing in a friendship?",
        answers: [
            {text: "Fame", correct: false},
            {text: "Competition", correct: false},
            {text: "Similar interests", correct: false},
            {text: "Loyalty", correct: true},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;   

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}! &#128516;` ;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();