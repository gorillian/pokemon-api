const POKEAPI_BASE = 'https://pokeapi.co/api/v2'

export function fetchFromPokeapi(path) {
  return $fetch(`${POKEAPI_BASE}/${path.replace(/^\//, '')}`)
}
