import type { PokemonListItem } from '~/types/pokemon'

export function usePokemonList() {
  return useFetch<PokemonListItem[]>('/api/pokemon')
}
