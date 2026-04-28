"use strict";
let btn = document.getElementById("start");

btn.onclick = function() {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  let op = document.getElementById("operation").value;
  let result;

  if (op === "add") result = a + b;
  else if (op === "sub") result = a - b;
  else if (op === "multi") result = a * b;
  else result = a / b;

  document.getElementById("result").textContent = result;
};