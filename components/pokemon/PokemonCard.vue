<script setup lang="ts">
import type { PokemonListItem } from '~/types/pokemon'

defineProps<{
  pokemon: PokemonListItem
}>()
</script>

<template>
  <NuxtLink :to="`/pokemon/${pokemon.id}`" class="card">
    <img :src="pokemon.thumbnail" :alt="pokemon.name" />
    <span>{{ pokemon.name }}</span>
  </NuxtLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: inherit;
  text-decoration: none;
}

.card img {
  width: 96px;
  height: 96px;
  object-fit: contain;
}
</style>
