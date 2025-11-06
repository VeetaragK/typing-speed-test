// Sample texts for typing test
const sampleTexts = [
    "The quick brown fox jumps over the lazy dog. Programming is both an art and a science that requires dedication and practice.",
    "Life is what happens when you are busy making other plans. Every moment counts and every effort matters in the journey of success.",
    "Technology has revolutionized the way we communicate and work. The future belongs to those who believe in the beauty of their dreams.",
    "Practice makes perfect, and consistency is the key to mastery. Never give up on something you truly believe in.",
    "The only way to do great work is to love what you do. Stay hungry, stay foolish, and keep learning every single day."
];

// DOM Elements
const textDisplay = document.getElementById('textDisplay');
const inputArea = document.getElementById('inputArea');
const startBtn = document.getElementById('startBtn');
const endBtn = document.getElementById('endBtn');
const resetBtn = document.getElementById('resetBtn');
const tryAgainBtn = document.getElementById('tryAgainBtn');
const timerDisplay = document.getElementById('timer');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const resultsDiv = document.getElementById('results');
const finalWpm = document.getElementById('finalWpm');
const finalAccuracy = document.getElementById('finalAccuracy');
const timeTaken = document.getElementById('timeTaken');
const correctCharsDisplay = document.getElementById('correctChars');
const totalChars = document.getElementById('totalChars');
const errorCount = document.getElementById('errorCount');

// Game state variables
let currentText = '';
let timeLeft = 60;
let timerInterval = null;
let isTestActive = false;
let correctChars = 0;
let totalTypedChars = 0;

// Initialize the test
function initTest() {
    currentText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    displayText();
}

// Display the text to type
function displayText() {
    textDisplay.innerHTML = currentText.split('').map((char, index) => {
        return `<span id="char-${index}">${char}</span>`;
    }).join('');
}

// Start the typing test
function startTest() {
    if (isTestActive) return;
    
    isTestActive = true;
    timeLeft = 60;
    correctChars = 0;
    totalTypedChars = 0;
    
    inputArea.value = '';
    inputArea.disabled = false;
    inputArea.focus();
    
    resultsDiv.classList.add('hidden');
    startBtn.classList.add('hidden');
    endBtn.classList.remove('hidden');
    resetBtn.disabled = true;
    
    initTest();
    
    timerInterval = setInterval(updateTimer, 1000);
}

// Update timer
function updateTimer() {
    timeLeft--;
    timerDisplay.textContent = timeLeft + 's';
    
    if (timeLeft <= 0) {
        endTest();
    }
}

// Handle input
inputArea.addEventListener('input', function() {
    if (!isTestActive) return;
    
    const typedText = inputArea.value;
    totalTypedChars = typedText.length;
    correctChars = 0;
    
    // Update character display
    for (let i = 0; i < currentText.length; i++) {
        const charElement = document.getElementById(`char-${i}`);
        
        if (i < typedText.length) {
            if (typedText[i] === currentText[i]) {
                charElement.classList.add('correct');
                charElement.classList.remove('incorrect', 'current');
                correctChars++;
            } else {
                charElement.classList.add('incorrect');
                charElement.classList.remove('correct', 'current');
            }
        } else if (i === typedText.length) {
            charElement.classList.add('current');
            charElement.classList.remove('correct', 'incorrect');
        } else {
            charElement.classList.remove('correct', 'incorrect', 'current');
        }
    }
    
    // Update stats
    updateStats();
    
    // Check if test is complete
    if (typedText.length >= currentText.length) {
        endTest();
    }
});

// Update statistics
function updateStats() {
    // Calculate WPM (Words Per Minute)
    const timeElapsed = 60 - timeLeft;
    const wordsTyped = correctChars / 5; // Standard: 5 characters = 1 word
    const wpm = timeElapsed > 0 ? Math.round((wordsTyped / timeElapsed) * 60) : 0;
    wpmDisplay.textContent = wpm;
    
    // Calculate accuracy
    const accuracy = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 100;
    accuracyDisplay.textContent = accuracy + '%';
}

// End the test
function endTest() {
    isTestActive = false;
    clearInterval(timerInterval);
    inputArea.disabled = true;
    startBtn.classList.remove('hidden');
    endBtn.classList.add('hidden');
    resetBtn.disabled = false;
    
    // Calculate final stats
    const timeElapsed = 60 - timeLeft;
    const wordsTyped = correctChars / 5;
    const finalWpmValue = timeElapsed > 0 ? Math.round((wordsTyped / timeElapsed) * 60) : 0;
    const accuracy = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 0;
    const errors = totalTypedChars - correctChars;
    
    // Display results
    finalWpm.textContent = finalWpmValue + ' WPM';
    finalAccuracy.textContent = accuracy + '%';
    timeTaken.textContent = timeElapsed + 's';
    correctCharsDisplay.textContent = correctChars;
    totalChars.textContent = totalTypedChars;
    errorCount.textContent = errors;
    
    resultsDiv.classList.remove('hidden');
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Reset the test
function resetTest() {
    isTestActive = false;
    clearInterval(timerInterval);
    
    timeLeft = 60;
    correctChars = 0;
    totalTypedChars = 0;
    
    timerDisplay.textContent = '60s';
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '100%';
    
    inputArea.value = '';
    inputArea.disabled = true;
    startBtn.classList.remove('hidden');
    endBtn.classList.add('hidden');
    resetBtn.disabled = false;
    
    resultsDiv.classList.add('hidden');
    
    initTest();
}

// Event listeners
startBtn.addEventListener('click', startTest);
endBtn.addEventListener('click', endTest);
resetBtn.addEventListener('click', resetTest);
tryAgainBtn.addEventListener('click', resetTest);

// Initialize on page load
initTest();