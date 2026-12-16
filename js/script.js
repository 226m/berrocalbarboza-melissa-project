
const correctAnswers = ["Watermelon Sugar", "Golden", "American Girls"];
const correctYear = 2019;
const pointsPerSong = 30;


const calculateButton = document.getElementById("calculate-btn");
const yearInput = document.getElementById("bonus-year");
const errorMessage = document.getElementById("error-message");
const resultsArea = document.getElementById("results");

function getBonusPoints(yearGuess) {
  const difference = Math.abs(yearGuess - correctYear);

  if (difference === 0) {
    return 10;
  } else if (difference === 1) {
    return 5;
  } else {
    return 0;
  }
}

function getFanMessage(score) {
  if (score >= 90) {
    return "Certified Harrie 💚";
  } else if (score >= 60) {
    return "Real fan!";
  } else if (score >= 30) {
    return "Casual listener";
  } else {
    return "Time to press play on some Harry 🎧";
  }
}


function showError(message) {
  errorMessage.textContent = message;
  yearInput.classList.add("invalid");
}

function clearPage() {
  errorMessage.textContent = "";
  yearInput.classList.remove("invalid");
  resultsArea.textContent = "";
}


function calculateScore() {
  clearPage();

  const yearText = yearInput.value;
  const yearGuess = Number(yearText);

  if (yearText === "" || Number.isNaN(yearGuess) || yearGuess < 0) {
    showError("Please enter a valid year for the bonus question.");
    return;
  }

  const resultsList = document.createElement("ul");
  let correctSongs = 0;

  for (let i = 0; i < correctAnswers.length; i++) {
    const songSelect = document.getElementById("song" + (i + 1));
    const guess = songSelect.value;
    const listItem = document.createElement("li");

    if (guess === correctAnswers[i]) {
      correctSongs++;
      listItem.textContent = "Clue " + (i + 1) + ": " + guess + " is correct! +" + pointsPerSong;
    } else if (guess === "") {
      listItem.textContent = "Clue " + (i + 1) + ": no answer. It was " + correctAnswers[i] + ". +0";
    } else {
      listItem.textContent = "Clue " + (i + 1) + ": you picked " + guess + ", but it was " + correctAnswers[i] + ". +0";
    }

    resultsList.append(listItem);
  }


  const bonusPoints = getBonusPoints(yearGuess);
  const bonusItem = document.createElement("li");
  bonusItem.textContent = "Bonus: you said " + yearGuess + ", the answer is " + correctYear + ". +" + bonusPoints;
  resultsList.append(bonusItem);

  // Total score
  const score = correctSongs * pointsPerSong + bonusPoints;

  const scoreText = document.createElement("p");
  scoreText.textContent = "Your score: " + score + " out of 100";

  const fanText = document.createElement("p");
  fanText.textContent = getFanMessage(score);
  fanText.classList.add("fan-message");

  resultsArea.append(resultsList, scoreText, fanText);
}


calculateButton.addEventListener("click", calculateScore);