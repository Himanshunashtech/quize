// Quiz data with multiple categories
const quizData = {
    general: [
        {
            question: "What is the capital of France?",
            options: ["London", "Berlin", "Paris", "Madrid"],
            correctAnswer: 2,
            difficulty: "easy",
            time: 30
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correctAnswer: 1,
            difficulty: "easy",
            time: 30
        },
        {
            question: "Who wrote 'Romeo and Juliet'?",
            options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
            correctAnswer: 1,
            difficulty: "easy",
            time: 30
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
            correctAnswer: 1,
            difficulty: "medium",
            time: 45
        },
        {
            question: "Which element has the chemical symbol 'O'?",
            options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
            correctAnswer: 1,
            difficulty: "easy",
            time: 30
        }
    ],
    science: [
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correctAnswer: 2,
            difficulty: "medium",
            time: 45
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correctAnswer: 2,
            difficulty: "easy",
            time: 30
        },
        {
            question: "How many bones are in the human body?",
            options: ["206", "196", "216", "226"],
            correctAnswer: 0,
            difficulty: "medium",
            time: 45
        },
        {
            question: "What is the speed of light?",
            options: ["299,792,458 m/s", "150,000,000 m/s", "1,080,000,000 km/h", "671,000,000 mph"],
            correctAnswer: 0,
            difficulty: "hard",
            time: 60
        },
        {
            question: "Which gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            correctAnswer: 2,
            difficulty: "easy",
            time: 30
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            options: ["1944", "1945", "1946", "1947"],
            correctAnswer: 1,
            difficulty: "medium",
            time: 45
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "John Adams", "George Washington", "James Madison"],
            correctAnswer: 2,
            difficulty: "easy",
            time: 30
        },
        {
            question: "The ancient civilization of Mesopotamia was located in which modern-day country?",
            options: ["Egypt", "Greece", "Iraq", "Iran"],
            correctAnswer: 2,
            difficulty: "medium",
            time: 45
        },
        {
            question: "Which empire was ruled by Julius Caesar?",
            options: ["Greek Empire", "Roman Empire", "Ottoman Empire", "Byzantine Empire"],
            correctAnswer: 1,
            difficulty: "medium",
            time: 45
        },
        {
            question: "When did the Berlin Wall fall?",
            options: ["1987", "1988", "1989", "1990"],
            correctAnswer: 2,
            difficulty: "medium",
            time: 45
        }
    ],
    technology: [
        {
            question: "What does 'HTTP' stand for?",
            options: ["HyperText Transfer Protocol", "HighTech Transfer Process", "Hyper Transfer Text Protocol", "HighLevel Text Protocol"],
            correctAnswer: 0,
            difficulty: "medium",
            time: 45
        },
        {
            question: "Which company developed the JavaScript programming language?",
            options: ["Microsoft", "Sun Microsystems", "Netscape", "Apple"],
            correctAnswer: 2,
            difficulty: "hard",
            time: 60
        },
        {
            question: "What year was the first iPhone released?",
            options: ["2005", "2006", "2007", "2008"],
            correctAnswer: 2,
            difficulty: "easy",
            time: 30
        },
        {
            question: "What does 'CPU' stand for?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Process Utility", "Computer Processing Unit"],
            correctAnswer: 0,
            difficulty: "easy",
            time: 30
        },
        {
            question: "Which of these is not a programming language?",
            options: ["Python", "Java", "HTML", "C++"],
            correctAnswer: 2,
            difficulty: "easy",
            time: 30
        }
    ]
};

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-btn');
const reviewBtn = document.getElementById('review-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');

const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const currentScoreEl = document.getElementById('current-score');
const progressFill = document.getElementById('progress-fill');

const finalScoreEl = document.getElementById('final-score');
const correctAnswersEl = document.getElementById('correct-answers');
const totalAnsweredEl = document.getElementById('total-answered');
const resultMessageEl = document.getElementById('result-message');

const categories = document.querySelectorAll('.category');
const totalQuestionsPreview = document.getElementById('total-questions-preview');
const timePreview = document.getElementById('time-preview');
const difficultyPreview = document.getElementById('difficulty-preview');

// Quiz state
let currentCategory = 'general';
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let questions = [];
let answeredQuestions = new Set();

// Initialize the app
function init() {
    // Set up event listeners
    startBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', showNextQuestion);
    submitBtn.addEventListener('click', showResults);
    restartBtn.addEventListener('click', restartQuiz);
    reviewBtn.addEventListener('click', reviewAnswers);
    
    // Category selection
    categories.forEach(category => {
        category.addEventListener('click', () => {
            categories.forEach(c => c.classList.remove('selected'));
            category.classList.add('selected');
            currentCategory = category.getAttribute('data-category');
            updateCategoryPreview();
        });
    });
    
    // Load questions for the default category
    loadQuestions(currentCategory);
    updateCategoryPreview();
    
    // Animate welcome screen features
    animateFeatures();
}

// Animate feature elements
function animateFeatures() {
    const features = document.querySelectorAll('.feature');
    features.forEach((feature, index) => {
        setTimeout(() => {
            feature.style.opacity = '1';
            feature.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Update category preview information
function updateCategoryPreview() {
    const categoryQuestions = quizData[currentCategory];
    totalQuestionsPreview.textContent = categoryQuestions.length;
    
    // Calculate total time and average difficulty
    const totalTime = categoryQuestions.reduce((sum, question) => sum + question.time, 0);
    const totalMinutes = Math.ceil(totalTime / 60);
    timePreview.textContent = totalMinutes;
    
    // Calculate average difficulty
    const difficulties = categoryQuestions.map(q => q.difficulty);
    const difficultyCount = {
        easy: difficulties.filter(d => d === 'easy').length,
        medium: difficulties.filter(d => d === 'medium').length,
        hard: difficulties.filter(d => d === 'hard').length
    };
    
    let avgDifficulty = 'Easy';
    if (difficultyCount.hard > difficultyCount.easy && difficultyCount.hard > difficultyCount.medium) {
        avgDifficulty = 'Hard';
    } else if (difficultyCount.medium > difficultyCount.easy) {
        avgDifficulty = 'Medium';
    }
    
    difficultyPreview.textContent = avgDifficulty;
}

// Load questions for the selected category
function loadQuestions(category) {
    questions = [...quizData[category]];
    totalQuestionsEl.textContent = questions.length;
}

// Start the quiz
function startQuiz() {
    // Animate transition
    welcomeScreen.style.animation = 'slideOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        quizScreen.style.animation = 'slideIn 0.5s ease-out forwards';
        
        // Reset quiz state
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = Array(questions.length).fill(null);
        answeredQuestions.clear();
        
        // Load the first question
        showQuestion();
        updateProgressBar();
        updateScore();
    }, 500);
}

// Display the current question
function showQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update question number and text
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;
    
    // Clear options container
    optionsContainer.innerHTML = '';
    
    // Create option elements
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        
        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
            
            // Show correct/incorrect styling if this question was answered
            if (answeredQuestions.has(currentQuestionIndex)) {
                if (index === question.correctAnswer) {
                    optionElement.classList.add('correct');
                } else if (userAnswers[currentQuestionIndex] === index) {
                    optionElement.classList.add('incorrect');
                }
            }
        }
        
        optionElement.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
        
        // Add animation to options
        optionElement.style.animationDelay = `${index * 0.1}s`;
        optionElement.style.opacity = '0';
        optionElement.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            optionElement.style.opacity = '1';
            optionElement.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === questions.length - 1;
    nextBtn.classList.toggle('hidden', currentQuestionIndex === questions.length - 1);
    submitBtn.classList.toggle('hidden', currentQuestionIndex !== questions.length - 1);
    
    // Show/hide feedback based on whether question was answered
    if (answeredQuestions.has(currentQuestionIndex)) {
        const isCorrect = userAnswers[currentQuestionIndex] === question.correctAnswer;
        if (isCorrect) {
            feedback.textContent = "Correct! Well done.";
            feedback.className = 'feedback correct';
        } else {
            feedback.textContent = `Incorrect. The correct answer is: ${question.options[question.correctAnswer]}`;
            feedback.className = 'feedback incorrect';
        }
    } else {
        feedback.classList.remove('correct', 'incorrect');
        feedback.textContent = '';
    }
    
    updateProgressBar();
}

// Select an option
function selectOption(optionIndex) {
    const question = questions[currentQuestionIndex];
    
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Add selected class to the clicked option
    document.querySelectorAll('.option')[optionIndex].classList.add('selected');
    
    // Store the user's answer
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Mark this question as answered
    answeredQuestions.add(currentQuestionIndex);
    
    // Check if the answer is correct and provide feedback
    const isCorrect = optionIndex === question.correctAnswer;
    
    if (isCorrect) {
        // Only add to score if this question wasn't already answered correctly
        if (!answeredQuestions.has(currentQuestionIndex) || userAnswers[currentQuestionIndex] !== question.correctAnswer) {
            score++;
        }
        feedback.textContent = "Correct! Well done.";
        feedback.className = 'feedback correct';
        document.querySelectorAll('.option')[optionIndex].classList.add('correct');
    } else {
        feedback.textContent = `Incorrect. The correct answer is: ${question.options[question.correctAnswer]}`;
        feedback.className = 'feedback incorrect';
        document.querySelectorAll('.option')[optionIndex].classList.add('incorrect');
        // Also show the correct answer
        document.querySelectorAll('.option')[question.correctAnswer].classList.add('correct');
    }
    
    // Update score and progress
    updateScore();
    updateProgressBar();
}

// Update the score display
function updateScore() {
    currentScoreEl.textContent = score;
    
    // Add animation to score update
    currentScoreEl.style.transform = 'scale(1.2)';
    setTimeout(() => {
        currentScoreEl.style.transform = 'scale(1)';
    }, 300);
}

// Update the progress bar
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
}

// Show the previous question
function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

// Show the next question
function showNextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
}

// Show the results screen
function showResults() {
    // Calculate final score based on correct answers
    let finalScore = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === questions[index].correctAnswer) {
            finalScore++;
        }
    });
    
    // Animate transition
    quizScreen.style.animation = 'slideOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        quizScreen.classList.add('hidden');
        resultsScreen.classList.remove('hidden');
        resultsScreen.style.animation = 'slideIn 0.5s ease-out forwards';
        
        // Calculate final score percentage
        const percentage = Math.round((finalScore / questions.length) * 100);
        finalScoreEl.textContent = percentage;
        correctAnswersEl.textContent = finalScore;
        totalAnsweredEl.textContent = questions.length;
        
        // Set result message based on score
        if (percentage >= 80) {
            resultMessageEl.textContent = "Excellent! You're a quiz master!";
        } else if (percentage >= 60) {
            resultMessageEl.textContent = "Good job! You know your stuff.";
        } else if (percentage >= 40) {
            resultMessageEl.textContent = "Not bad! Keep learning.";
        } else {
            resultMessageEl.textContent = "Keep studying! You'll do better next time.";
        }
        
        // Update the score circle with animation
        const scoreCircle = document.querySelector('.score-circle');
        let currentPercent = 0;
        const interval = setInterval(() => {
            if (currentPercent >= percentage) {
                clearInterval(interval);
            } else {
                currentPercent++;
                scoreCircle.style.background = `conic-gradient(var(--primary) 0% ${currentPercent}%, #e9ecef ${currentPercent}% 100%)`;
            }
        }, 20);
    }, 500);
}

// Review answers (placeholder function)
function reviewAnswers() {
    alert('Review feature would show all questions with correct/incorrect answers here.');
    // In a full implementation, this would navigate to a review screen
}

// Restart the quiz
function restartQuiz() {
    resultsScreen.style.animation = 'slideOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        resultsScreen.classList.add('hidden');
        welcomeScreen.classList.remove('hidden');
        welcomeScreen.style.animation = 'slideIn 0.5s ease-out forwards';
        loadQuestions(currentCategory);
        updateCategoryPreview();
        animateFeatures();
    }, 500);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);