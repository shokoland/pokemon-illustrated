'use strict';

const container = document.getElementById('pokemon-container');

async function fetchPokemon(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return await response.json();

}

function createPokemonCard(pokemon) {
  const card = document.createElement('div');
  card.classList.add('pokemon-card');
  const img = document.createElement('img');
  img.src = pokemon.sprites.front_default;

  const name = document.createElement('h3');
  name.textContent = pokemon.name;

  const number = document.createElement('p');
  number.textContent = `No.${pokemon.id}`;

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(number);
  container.appendChild(card);
}

async function loadPokemon() {
  for (let i = 1; i <= 151; i++) {
    const pokemon = await fetchPokemon(i);
    createPokemonCard(pokemon);
  }
}

loadPokemon();

