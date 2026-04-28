"use strict";
async function search(evt) {
  evt.preventDefault();
  const value = document.getElementById("query").value;
  try {
    const response = await fetch("https://api.chucknorris.io/jokes/search?query=" + value);
    const data = await response.json();
    document.getElementById("results").innerHTML = "";
    for (let i = 0; i < data.result.length; i++) {
      document.getElementById("results").innerHTML += "<article><p>" + data.result[i].value + "</p></article>";
    }
  } catch (error) {
    console.log(error.message);
  }
}

document.getElementById("form").addEventListener("submit", search);