const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export const fetchPokemonById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
  };
};

export const fetchMultiplePokemon = async (ids) => {
  return await Promise.all(ids.map(fetchPokemonById));
};