<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="menu-header">
      <div class="menu-wrapper">
        <div class="brand">Routes in Vue</div>
        <nav class="nav-links">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/dashboard">Dashboard</RouterLink>
          <RouterLink to="/produto/42">Produto 42</RouterLink>
        </nav>
      </div>
    </div>
  </header>

  <main class="content">
    <RouterView />
  </main>
</template>

<style scoped>
header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  /* use a CSS variable so content padding can follow the actual height */
  --header-height: 64px;
  height: var(--header-height);
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
  z-index: 1000;
  display: flex;
  align-items: center;
}

.menu-wrapper {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-weight: 600;
}

.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-links a {
  color: #333333;
  text-decoration: none;
  padding: 0.4rem 0.6rem;
  border-radius: 4px;
}

.nav-links a.router-link-exact-active,
.nav-links a:hover {
  background: #f3f4f6;
}

.content {
  /* empurra o conteúdo para abaixo do header utilizando as variaves do css */
  padding-top: calc(var(--header-height) + 8px);
  min-height: calc(100vh - var(--header-height));
}

@media (max-width: 600px) {
  .nav-links {
    gap: 0.5rem;
  }
  header {
    height: 56px;
  }
  .content {
    padding-top: 64px;
  }
}
</style>
