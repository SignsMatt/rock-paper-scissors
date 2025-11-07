function getComputerChoice() {
  let seed = Math.random();

  if (seed < 0.33) return 1;
  if (seed < 0.66) return 2;
  return 3;
}

function getHumanChoice() {
  let response = prompt("Choose (1) Rock, (2) Paper, or (3) Scissors:");
  if (+response === 1 || +response === 2) return +response;
  return 3;
}

function convertChoiceNumberToText(choice) {
  if (choice === 1) return "Rock";
  if (choice === 2) return "Paper";
  if (choice === 3) return "Scissors";
}

function determineWinner(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) return 0;
  else if (((humanChoice - computerChoice) % 3) % 2 === 1) return 1;
  else return 2;
}

function tallyAndPrintResults(humanChoice, computerChoice, result) {
  const humanText = convertChoiceNumberToText(humanChoice);
  const computerText = convertChoiceNumberToText(computerChoice);

  if (result === 0) {
    console.log("It's a tie!");
  } else if (result === 1) {
    console.log(`${humanText} beats ${computerText}. You win!`);
    humanScore += 1;
  } else if (result === 2) {
    console.log(`${computerText} beats ${humanText}. Computer wins!`);
    computerScore += 1;
  }
}

function playRound() {
  const humanChoice = getHumanChoice();
  const computerChoice = getComputerChoice();
  const result = determineWinner(humanChoice, computerChoice);
  tallyAndPrintResults(humanChoice, computerChoice, result);
}

function playGame() {
  for (i = 0; i < 5; i++) {
    playRound();
  }

  console.log(`Final score: You won ${humanScore} rounds, and I won ${computerScore} rounds.`);
}

let humanScore = 0;
let computerScore = 0;

playGame();
