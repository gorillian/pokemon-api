import type { PokemonDetail } from '~/types/pokemon'

export function usePokemonDetail(id: string) {
  return useFetch<PokemonDetail>(`/api/pokemon/${id}`)
}
