<template>
  <header>
    <NuxtLink to="/"><h1>Pokédex</h1></NuxtLink>
  </header>
</template>

<style scoped>
header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

a {
  color: inherit;
  text-decoration: none;
}

h1 {
  margin: 0;
  font-size: 1.5rem;
}
</style>
