//
/*
import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`

setupCounter(document.querySelector('#counter'))
//
*/

import {
  renderPokemon,
  renderError,
  renderSuccess
} from "./dom-helpers.js";

import {
  getRandomPokemon,
  postDiscoveredPokemon
} from "./fetch-helpers.js";

const button = document.querySelector("#discover-button");
const form = document.querySelector("#capture-form");

const getAndRenderPokemon = async () => {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderSuccess("");
    renderError(error.message);
    return;
  }

  renderPokemon(data);
  renderError("");
  renderSuccess(`${data.name} was discovered!`);

  // Autofill form with discovered pokemon
  form.elements.name.value = data.name;
  form.elements.types.value = data.types;
};

getAndRenderPokemon();

button.addEventListener("click", getAndRenderPokemon);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formValues = {
    name: form.elements.name.value,
    types: form.elements.types.value,
    isFavorite: form.elements.isFavorite.checked
  };

  const { error } = await postDiscoveredPokemon(formValues);

  if (error) {
    renderSuccess("");
    renderError("Error: unable to capture Pokémon. Please try again later");
    return;
  }

  renderError("");
  renderSuccess(`${formValues.name} has been captured!`);
  form.reset();
});