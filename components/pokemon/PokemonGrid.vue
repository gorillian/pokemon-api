<script setup lang="ts">
import type { PokemonListItem } from '~/types/pokemon'

defineProps<{
  pokemon: PokemonListItem[]
}>()
</script>

<template>
  <div v-if="pokemon.length" class="grid">
    <PokemonCard v-for="item in pokemon" :key="item.id" :pokemon="item" />
  </div>
  <p v-else>No Pokémon found.</p>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
}
</style>
