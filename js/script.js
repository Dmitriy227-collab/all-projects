

"use strict";

const movieDB = {
  movies: [
    "Мстители",
    "Люди Икс",
    "Чёрная пантера",
    "Интерстеллар",
    "Субстанция",
    "Аватар",
    "Веном 3",
  ],
};

function deletAdv(param) {
  return param.remove();
}
deletAdv(document.querySelector(".promo__adv"));

let text = document.querySelector(".promo__genre");

function changedText(txt) {
  return (txt.textContent = "ДРАММА");
}
changedText(text);

let bg = document.querySelector(".promo__bg");
function changedGb(backgrounds) {
  backgrounds.style.background = `url('../img/bg.jpg') center center / cover no-repeat`;
}
if (bg) {
  changedGb(bg);
}

function JostkayaFunction() {
  const filmsNow = document.querySelector(".promo__interactive-list");
  const sortMovies = movieDB.movies.sort();

  filmsNow.innerHTML = "";
  sortMovies.forEach((films, i) => {
    filmsNow.innerHTML += ` 
    <li class="promo__interactive-item"> ${i + 1}. ${films} 
    <div class="delete"></div>
    </li>
    `;
    trash();
  });
}
JostkayaFunction();


function newChagne() {
  let form = document.querySelector(".add"),
    inputValue = document.querySelector(".adding__input"),
    checkboxForm = form.querySelectorAll('input')[1];

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (inputValue.value.length >= 21) {
      inputValue.value = inputValue.value.slice(0, 21) + "...";
    }
    if (checkboxForm.checked) {
        console.log('Добавляем любимый фильм')
    } else {
      console.log('Не то')
    }

    movieDB.movies.push(inputValue.value);
    movieDB.movies.sort();

    console.log(movieDB.movies);
    JostkayaFunction();
  });
}

newChagne();

function trash() {
  const filmsNow = document.querySelector(".promo__interactive-list");
  let deleteList = filmsNow.querySelectorAll(".delete");
  deleteList.forEach((btn, i) => {
   btn.addEventListener('click', (e) => {
     movieDB.movies.splice(i, 1);
     JostkayaFunction();
   })
  });
}

trash();