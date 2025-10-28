<template>
  <main class="login">
    <h1>Login</h1>
    <p>Você precisa estar autenticado para acessar o Dashboard.</p>
    <div>
      <button class="btn-primary" @click="doLogin">Entrar</button>
    </div>
  </main>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { login } from '../auth'

const router = useRouter()
const route = useRoute()

function doLogin() {
  login()
  const redirectTo = route.query.redirect || '/dashboard'
  router.push(redirectTo)
}
</script>

<style scoped>
.login {
  padding: 1.25rem;
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.login h1 {
  margin-bottom: 0.5rem;
}

.login p {
  margin-bottom: 1rem;
  color: #4b5563;
}

.btn-primary {
  display: inline-block;
  background: linear-gradient(180deg,#2563eb,#1e40af);
  color: #fff;
  border: none;
  padding: 0.6rem 1.1rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(37,99,235,0.16);
  transition: transform .08s ease, box-shadow .12s ease, filter .08s ease;
}

.btn-primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.03);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 4px 10px rgba(16,24,40,0.12);
}

.btn-primary:focus {
  outline: 2px solid rgba(37,99,235,0.18);
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .btn-primary {
    width: 100%;
    padding: 0.8rem 1rem;
  }
}
</style>
