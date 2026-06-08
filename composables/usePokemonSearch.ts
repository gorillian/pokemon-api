import type { PokemonListItem } from '~/types/pokemon'

export function usePokemonSearch(pokemon: Ref<PokemonListItem[]>) {
  const search = ref('')

  const filteredPokemon = computed(() => {
    const query = search.value.trim().toLowerCase()
    if (!query) return pokemon.value
    return pokemon.value.filter((p) => p.name.toLowerCase().includes(query))
  })

  return { search, filteredPokemon }
}
