const pokedexContainer = document.getElementById('pokedex');
const numeroDePokemons = 1000; // Quantos queremos carregar?

// Dicionário de cores baseado no tipo do Pokémon
const cores = {
    fire: '#fddfdf',
    grass: '#defde0',
    electric: '#fcf7de',
    water: '#def3fd',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5'
};

// Função principal para buscar os Pokémon
const buscarPokemons = async () => {
    for (let i = 1; i <= numeroDePokemons; i++) {
        await getPokemon(i);
    }
};

// Faz a requisição na API para um Pokémon específico
const getPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const resposta = await fetch(url);
    const dados = await resposta.json();
    criarCardPokemon(dados);
};

// Constrói o HTML do Card e joga na tela
const criarCardPokemon = (pokemon) => {
    const card = document.createElement('div');
    card.classList.add('pokemon-card');

    // Pega o primeiro tipo do Pokémon para definir a cor
    const tipo = pokemon.types[0].type.name;
    const corDeFundo = cores[tipo];
    card.style.backgroundColor = corDeFundo;

    // Monta o conteúdo interno do card
    const cardHTML = `
        <div class="imagem-container">
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        </div>
        <div class="info">
            <span class="numero">#${pokemon.id.toString().padStart(3, '0')}</span>
            <h3 class="nome">${pokemon.name}</h3>
            <small class="tipo">Tipo: <span>${tipo}</span></small>
        </div>
    `;

    card.innerHTML = cardHTML;
    pokedexContainer.appendChild(card);
};

// Inicia o processo
buscarPokemons();