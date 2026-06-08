<script setup lang="ts">
const id = useRoute().params.id as string
const { data: pokemon, pending, error } = usePokemonDetail(id)
</script>

<template>
  <section class="page">
    <NuxtLink to="/">← Back</NuxtLink>

    <p v-if="pending">Loading...</p>
    <p v-else-if="error">Pokémon not found.</p>
    <PokemonProfile v-else-if="pokemon" :pokemon="pokemon" />
  </section>
</template>

<style scoped>
a {
  display: inline-block;
  margin-bottom: 1.5rem;
}
</style>
