export function renderPokemon(pokemonObj) {
  const list = document.querySelector("#discovered-list");

  const li = document.createElement("li");

  const name = document.createElement("h3");
  name.textContent = pokemonObj.name.charAt(0).toUpperCase() + pokemonObj.name.slice(1);

  const types = document.createElement("p");
  types.textContent = `Types: ${pokemonObj.types}`;

  const img = document.createElement("img");
  img.src = pokemonObj.sprite;
  img.alt = pokemonObj.name;

  li.append(name, types, img);
  list.append(li);
}

export function renderError(msg) {
  document.querySelector("#error").textContent = msg;
}

export function renderSuccess(msg) {
  document.querySelector("#success").textContent = msg;
}