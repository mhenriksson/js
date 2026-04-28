"use strict";

async function search(evt) {
  evt.preventDefault();
  const value = document.getElementById("query").value;
  try {
    const response = await fetch("https://api.tvmaze.com/search/shows?q=" + value);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

document.getElementById("form").addEventListener("submit", search);