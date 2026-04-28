"use strict";
let numbers = [];
for (let i = 0; i < 5; i++) {
  numbers[i] = Number(prompt("Enter number " + (i+1) + ":"));
}

for (let i = 4; i >= 0; i--) {
  console.log(numbers[i]);
}