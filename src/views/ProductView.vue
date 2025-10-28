<template>
  <main class="product">
    <h1>Produto</h1>
    <p>ID: {{ route.params.id }}</p>
  </main>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

<style scoped>

</style>