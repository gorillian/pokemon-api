<script setup lang="ts">
const { data, pending, error } = usePokemonList()
const pokemon = computed(() => data.value ?? [])
const { search, filteredPokemon } = usePokemonSearch(pokemon)
</script>

<template>
  <section class="page">
    <h2 class="page-title">Pokémon List</h2>

    <p v-if="pending">Loading...</p>
    <p v-else-if="error">Failed to load Pokémon.</p>
    <template v-else>
      <PokemonSearch v-model="search" />
      <PokemonGrid :pokemon="filteredPokemon" />
    </template>
  </section>
</template>

<style scoped>
.page-title {
  margin: 0 0 1.5rem;
}
</style>
