"use strict";
let year = Number(prompt("Enter a year:"));

if (year % 400 === 0) {
  document.getElementById("out").textContent = year + " is a leap year.";
} else if (year % 100 === 0) {
  document.getElementById("out").textContent = year + " is not a leap year.";
} else if (year % 4 === 0) {
  document.getElementById("out").textContent = year + " is a leap year.";
} else {
  document.getElementById("out").textContent = year + " is not a leap year.";
}