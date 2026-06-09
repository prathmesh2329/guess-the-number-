let maxChance;
let secretNumber;
let leftattempts;
const section = document.getElementById('section');
const gameplay = document.getElementById('gameplay');
const chanceCount = document.getElementById('chancecount');
const guessInput = document.getElementById('guess-input');
const feedbackDisplay = document.getElementById('feedback');
const restartBtn = document.getElementById('restartbtn'); 
const chancebtns = document.querySelectorAll('.chancebtn'); 
const submitBtn = document.getElementById('submit');

chancebtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        maxChance = parseInt(e.target.dataset.chance, 10);
        initiateGame(); 
    });
});
function initiateGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    leftattempts = maxChance;
    chanceCount.textContent = leftattempts;
    feedbackDisplay.textContent = '';
    feedbackDisplay.className = '';
    guessInput.value = '';
    section.classList.add('hidden');
    gameplay.classList.remove('hidden');
    restartBtn.classList.add("hidden");
    guessInput.disabled = false;
    submitBtn.disabled = false; 
}
function checkGuess() {
    const guess = parseInt(guessInput.value, 10);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        showfeedback("Please enter a valid number between 1 to 100", "warning");
        return;
    }
    
    leftattempts--;
    chanceCount.textContent = leftattempts;
    
    if (guess === secretNumber) {
        showfeedback(`Correct! You guessed the number in ${maxChance - leftattempts} attempts!`, "success");
        endGame();
    } else if (leftattempts === 0) {
        showfeedback(`Game Over! The correct number was ${secretNumber}`, "error");
        endGame();
    } else if (guess < secretNumber) {
        showfeedback("Too low! Try a higher number", "error");
    } else {
        showfeedback("Too high! Try a lower number", "error");
    }
    
    guessInput.value = '';
    guessInput.focus();
}
function showfeedback(text, className) {
    feedbackDisplay.textContent = text;
    feedbackDisplay.className = className;
}

function endGame() {
    guessInput.disabled = true;
    submitBtn.disabled = true;
    restartBtn.classList.remove('hidden'); 
}

submitBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') checkGuess();
});

restartBtn.addEventListener('click', () => {
    gameplay.classList.add("hidden");
    section.classList.remove("hidden");  
});