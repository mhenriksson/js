"use strict";
let sides = Number(prompt("miten monta puolta nopassa?"));
let result;

function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}
do {
  result = rollDice(sides);
  document.getElementById("output").innerHTML += "<li>" + result + "</li>";
} while (result !== sides);