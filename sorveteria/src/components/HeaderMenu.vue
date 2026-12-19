<template>
  <header class="header">
    <div class="header-content">
      <h1 class="logo"> Gelato &amp; Cia</h1>
      <nav class="nav">
        <router-link to="/">Início</router-link>
        <router-link to="/sabores">Sabores</router-link>
        <router-link to="/novidades">Novidades</router-link>
        <router-link to="/promocoes">Promoções</router-link>
        <router-link to="/contato">Contato</router-link>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'HeaderMenu'
}
</script>

<style scoped>
.header {
  background-color: #ff6b9d;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1000px;
  margin: 0 auto;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.logo {
  font-size: 1.5rem;
}

.nav a {
  color: #ffffff;
  text-decoration: none;
  margin-left: 18px;
  font-weight: 600;
  padding-bottom: 4px;
}

.nav a.router-link-active {
  border-bottom: 2px solid #ffffff;
}
</style>
