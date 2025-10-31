"use strict";

const wrapper = document.querySelector(".wrapper");
const buttons = document.querySelectorAll(".button");
const buttonsArr = [...buttons];
const counter = document.querySelector(".counter");

wrapper.addEventListener("click", function (event) {
  buttonsArr.forEach((button) => {
    button.textContent = "Нажми на меня";
  });
  const clickedButton = event.target;
  clickedButton.textContent = "Нажата!";
  counter.textContent = String(parseInt(counter.textContent) + 1);
});
