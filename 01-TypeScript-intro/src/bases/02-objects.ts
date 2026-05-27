export const pokemonIds = [1, 2, 3, , 4, 5];

interface Pokemon {
    id: number;
    name: string;
    age?: number
}

export const bulbasur: Pokemon = {
    id: 1,
    name: 'Bulbasur',
}

export const pokemons: Pokemon[] = [];
pokemons.push(bulbasur);