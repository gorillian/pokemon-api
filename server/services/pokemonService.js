import { fetchFromPokeapi } from '../utils/pokeapiClient.js'
import { mapDetail, mapListItem } from '../utils/pokemonMapper.js'

export async function getList() {
  const { results } = await fetchFromPokeapi('pokemon?limit=60&offset=0')
  return results.map(mapListItem)
}

export async function getById(id) {
  const data = await fetchFromPokeapi(`pokemon/${id}`)
  return mapDetail(data)
}
