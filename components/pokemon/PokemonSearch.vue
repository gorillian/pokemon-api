<script setup lang="ts">
const search = defineModel<string>({ default: '' })
</script>

<template>
  <label>
    Search Pokémon
    <input v-model="search" type="search" placeholder="Filter by name..." />
  </label>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 1.5rem;
}

input {
  display: block;
  margin-top: 0.5rem;
  padding: 0.5rem;
  width: 100%;
  max-width: 24rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}
</style>
