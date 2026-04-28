'use strict';
let a = Number(prompt("Enter number 1:"));
let b = Number(prompt("Enter number 2:"));
let c = Number(prompt("Enter number 3:"));

document.getElementById("out").innerHTML =
  "Sum: " + (a+b+c) + "<br>" +
  "Product: " + (a*b*c) + "<br>" +
  "Average: " + ((a+b+c)/3);