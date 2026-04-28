"use strict";
let count = Number(prompt("How many participants?"));
let names = [];

for (let i = 0; i < count; i++) {
  names[i] = prompt("Enter name " + (i+1) + ":");
}

names.sort();

for (let i = 0; i < names.length; i++) {
  document.getElementById("out").innerHTML += "<li>" + names[i] + "</li>";
}