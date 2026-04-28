"use strict";
let result;

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}
do {
  result = rollDice();
  document.getElementById("out").innerHTML += "<li>" + result + "</li>";
} while (result !== 6);