"use strict";
let numbers = [];
let num = Number(prompt("Enter number(0 = stop):"));

while (num !== 0) {
  numbers.push(num);
  num = Number(prompt("Enter number(0 = stop):"));
}
numbers.sort(function(a, b) { return b - a; });

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}