const inputPokePropio = document.querySelector("#inputPokePropio");
const btn = document.querySelector("#btn-submit");
const btnFight = document.querySelector("#btn-fight");
const imgPokePropio = document.querySelector("#imgPokePropio");
const imgPokeRival = document.querySelector("#imgPokeRival");
const statsPropio = document.querySelector("#statsPropio");
const statsRival = document.querySelector("#statsRival");
const resultado = document.querySelector("#resultado");

let miPokemon = {};
let rivalPokemon = {};

const extraerStats = (data)=>{
    return {
        nombre: data.name,
        hp: data.stats[0].base_stat,
        ataque: data.stats[1].base_stat,
        defensa: data.stats[2].base_stat,
        velocidad: data.stats[5].base_stat,
        sprite: data.sprites.front_default
    };
};

const elegirMiPokemon =()=>{
    const numPoke = inputPokePropio.value;

    axios.get(`https://pokeapi.co/api/v2/pokemon/${numPoke}`)
        .then((response) => {
            miPokemon = extraerStats(response.data);
            console.log(response.data);
            imgPokePropio.src = miPokemon.sprite;
            statsPropio.textContent = `
            HP: ${miPokemon.hp} | ATK: ${miPokemon.ataque} | DEF: ${miPokemon.defensa} | VEl: ${miPokemon.velocidad}
            `;
            generarRival();
        });
};

const generarRival=()=>{
    const NumRandom = Math.floor(Math.random() * 999) + 1;

    axios.get(`https://pokeapi.co/api/v2/pokemon/${NumRandom}`)
        .then((response) => {
            rivalPokemon = extraerStats(response.data);
            imgPokeRival.src = rivalPokemon.sprite;
            statsRival.textContent = `
            HP: ${rivalPokemon.hp} | ATK: ${rivalPokemon.ataque} | DEF: ${rivalPokemon.defensa} | VEL: ${rivalPokemon.velocidad}
            `;
        });
};

const pelear = () => {
    let hp1 = miPokemon.hp;
    let hp2 = rivalPokemon.hp;

    let turno = miPokemon.velocidad >= rivalPokemon.velocidad; //True o false 

    while (hp1 > 0 && hp2 > 0) {
        if (turno) {
            let daño = miPokemon.ataque - rivalPokemon.defensa / 2;
            daño = Math.max(5, daño);
            hp2 -= daño;
        } else {
            let daño = rivalPokemon.ataque - miPokemon.defensa / 2;
            daño = Math.max(5, daño);
            hp1 -= daño;
        }

        turno = !turno;
    }

    if (hp1 > 0) {
        resultado.textContent = "Ganaste!";
    } else {
        resultado.textContent = "WASTED";
    }
};

btn.addEventListener("click", elegirMiPokemon);
btnFight.addEventListener("click", pelear);