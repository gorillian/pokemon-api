<script setup lang="ts">
import type { PokemonDetail } from '~/types/pokemon'

defineProps<{
  pokemon: PokemonDetail
}>()
</script>

<template>
  <article class="profile">
    <img :src="pokemon.image" :alt="pokemon.name" class="profile-image" />
    <div>
      <h2>{{ pokemon.name }}</h2>
      <p>Height: {{ pokemon.height / 10 }} m</p>
      <p>Weight: {{ pokemon.weight / 10 }} kg</p>
      <p>Abilities: {{ pokemon.abilities }}</p>
    </div>
  </article>
</template>

<style scoped>
.profile {
  display: grid;
  gap: 2rem;
}

.profile-image {
  width: 100%;
  max-width: 320px;
  object-fit: contain;
}

@media (min-width: 640px) {
  .profile {
    grid-template-columns: 320px 1fr;
  }
}
</style>
