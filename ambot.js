const choices = ['rock', 'paper', 'scissors'];
const choiceEmojis = { rock: '✊', paper: '✋', scissors: '✌️' };

const playerScoreElem = document.getElementById('player-score');
const computerScoreElem = document.getElementById('computer-score');
const tiesScoreElem = document.getElementById('ties-score');
const userChoiceIcon = document.getElementById('user-choice-icon');
const aiChoiceIcon = document.getElementById('ai-choice-icon');
const resultText = document.getElementById('result-text');
const choiceButtons = document.querySelectorAll('.choice-btn');
const resetButton = document.getElementById('reset-btn');


let playerScore = parseInt(localStorage.getItem('playerScore')) || 0;
let aiScore = parseInt(localStorage.getItem('aiScore')) || 0;
let ties = parseInt(localStorage.getItem('ties')) || 0;

playerScoreElem.textContent = playerScore;
computerScoreElem.textContent = aiScore;
tiesScoreElem.textContent = ties;

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return 'tie';
  }
  if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    return 'player';
  }
  return 'computer';
}

function updateScore(winner) {
  if (winner === 'player') {
    playerScore++;
  } else if (winner === 'computer') {
    aiScore++;
  } else {
    ties++;
  }
  
  playerScoreElem.textContent = playerScore;
  computerScoreElem.textContent = aiScore;
  tiesScoreElem.textContent = ties;
  
  localStorage.setItem('playerScore', playerScore);
  localStorage.setItem('aiScore', aiScore);
  localStorage.setItem('ties', ties);
}

function displayResult(playerChoice, computerChoice, winner) {
  userChoiceIcon.textContent = choiceEmojis[playerChoice];
  aiChoiceIcon.textContent = choiceEmojis[computerChoice];
  
  if (winner === 'player') {
    resultText.textContent = 'You Win! 🎉';
    resultText.className = 'result-message win';
    userChoiceIcon.className = 'choice-icon win';
    aiChoiceIcon.className = 'choice-icon lose';
  } else if (winner === 'computer') {
    resultText.textContent = 'You Lose! 😞';
    resultText.className = 'result-message lose';
    userChoiceIcon.className = 'choice-icon lose';
    aiChoiceIcon.className = 'choice-icon win';
  } else {
    resultText.textContent = "It's a Tie! 🤝";
    resultText.className = 'result-message tie';
    userChoiceIcon.className = 'choice-icon';
    aiChoiceIcon.className = 'choice-icon';
  }
}

function playGame(playerChoice) {
  const computerChoice = getComputerChoice();
  const winner = determineWinner(playerChoice, computerChoice);
  updateScore(winner);
  displayResult(playerChoice, computerChoice, winner);
}

choiceButtons.forEach(button => {
  button.addEventListener('click', function() {
    const playerChoice = this.getAttribute('data-choice');
    playGame(playerChoice);
  });
});

function resetGame() {
  playerScore = 0;
  aiScore = 0;
  ties = 0;
  
  playerScoreElem.textContent = playerScore;
  computerScoreElem.textContent = aiScore;
  tiesScoreElem.textContent = ties;
  
  localStorage.setItem('playerScore', playerScore);
  localStorage.setItem('aiScore', aiScore);
  localStorage.setItem('ties', ties);
  
  userChoiceIcon.textContent = '❔';
  aiChoiceIcon.textContent = '❔';
  resultText.textContent = 'Make a choice!';
  resultText.className = 'result-message';
  userChoiceIcon.className = 'choice-icon';
  aiChoiceIcon.className = 'choice-icon';
}

resetButton.addEventListener('click', resetGame);