// import './style.css'
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
// <section id="center">
//   <div class="hero">
//     <img src="${heroImg}" class="base" width="170" height="179">
//     <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
//     <img src="${viteLogo}" class="vite" alt="Vite logo" />
//   </div>
//   <div>
//     <h1>Get started</h1>
//     <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
//   </div>
//   <button id="counter" type="button" class="counter"></button>
// </section>

// <div class="ticks"></div>

// <section id="next-steps">
//   <div id="docs">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
//     <h2>Documentation</h2>
//     <p>Your questions, answered</p>
//     <ul>
//       <li>
//         <a href="https://vite.dev/" target="_blank">
//           <img class="logo" src="${viteLogo}" alt="" />
//           Explore Vite
//         </a>
//       </li>
//       <li>
//         <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//           <img class="button-icon" src="${javascriptLogo}" alt="">
//           Learn more
//         </a>
//       </li>
//     </ul>
//   </div>
//   <div id="social">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
//     <h2>Connect with us</h2>
//     <p>Join the Vite community</p>
//     <ul>
//       <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
//       <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
//       <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
//       <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
//     </ul>
//   </div>
// </section>

// <div class="ticks"></div>
// <section id="spacer"></section>
// `

// setupCounter(document.querySelector('#counter'))

import { getRandomPokemon, postDiscoveredPokemon } from "./fetch-helpers.js";
import { renderPokemon, renderError, renderSuccess } from "./dom-helpers.js";

async function getAndRenderPokemon() {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderSuccess("");
    renderError(error.message || "Failed to fetch Pokémon.");
  } else {
    renderPokemon(data);
    renderError("");
    renderSuccess(`${data.name.charAt(0).toUpperCase() + data.name.slice(1)} was discovered!`);
  }
}

// Load one Pokémon on page load
getAndRenderPokemon();

// Discover button
document.querySelector("#discover-button").addEventListener("click", getAndRenderPokemon);

// Catch form submission
document.querySelector("#catch-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.target;
  const name = form.elements["name"].value;
  const types = form.elements["types"].value;
  const isFavorite = form.elements["isFavorite"].checked; // boolean

  const formValues = { name, types, isFavorite };

  const { data, error } = await postDiscoveredPokemon(formValues);

  if (error) {
    renderSuccess("");
    renderError("Error: unable to capture Pokémon. Please try again later");
  } else {
    renderError("");
    renderSuccess(`${name} has been captured!`);
    form.reset();
  }
});