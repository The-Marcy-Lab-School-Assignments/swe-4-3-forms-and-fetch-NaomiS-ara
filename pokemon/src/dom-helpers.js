const list = document.querySelector("#discovered-list");
const errorEl = document.querySelector("#error");
const successEl = document.querySelector("#success");

export const renderPokemon = (pokemon) => {
  const li = document.createElement("li");

  const name = document.createElement("h3");
  name.textContent =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  const types = document.createElement("p");
  types.textContent = pokemon.types;

  const img = document.createElement("img");
  img.src = pokemon.sprite;
  img.alt = pokemon.name;

  li.append(name, types, img);
  list.appendChild(li);
};

export const renderError = (msg) => {
  errorEl.textContent = msg;
};

export const renderSuccess = (msg) => {
  successEl.textContent = msg;
};