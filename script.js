"use strict";
// document.querySelector(".number").textContent = 18;

document.querySelector(".guess").value = 16;

let secreteNumber = Math.trunc(Math.random() * 20 + 1);

let score = 20;
document.querySelector(".score").textContent = score;
let highScore = 0;
// document.querySelector(".number").textContent = secreteNumber;

document.querySelector(".check").addEventListener("click", function () {
  const guessNumber = Number(document.querySelector(".guess").value);
  console.log(guessNumber);

  if (!guessNumber) {
    DisplayMessage("No Number!");
  }

  // Win
  else if (secreteNumber === guessNumber) {
    DisplayMessage("Correct Guess! 🏆");
    document.querySelector("body").style.backgroundColor = "green";
    document.querySelector(".number").style.width = "30rem";

    if (score > highScore) {
      highScore = score;
      document.querySelector(".highscore").textContent = highScore;
    }
  } else if (secreteNumber !== guessNumber) {
    if (score > 1) {
      DisplayMessage(
        secreteNumber > guessNumber ? "Low Number" : "High Number"
      );
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      DisplayMessage("You Lost the Game!");
      score = 0;
      document.querySelector(".score").textContent = score;
    }
  }
});

document.querySelector(".agian").addEventListener("click", function () {
  score = 20;
  document.querySelector(".score").textContent = score;
  secreteNumber = Math.trunc(Math.random() * 20 + 1);
  DisplayMessage("Start gussing...");
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
  document.querySelector(".guess").value = "";
});

function DisplayMessage(message) {
  document.querySelector(".message").textContent = message;
}
