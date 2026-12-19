<template>
  <main class="container home">
    <h2>Os melhores sorvetes artesanais da cidade!</h2>
    <p>
      Feitos diariamente com frutas frescas, leite selecionado e muito carinho.
      Venha conhecer nossos sabores clássicos e especiais.
    </p>
    <router-link to="/sabores" class="btn">Ver Cardápio de Sabores</router-link>

    <section class="destaques">
      <div class="card">
        <h3>Ingredientes Naturais</h3>
        <p>Sem conservantes artificiais, apenas sabor de verdade.</p>
      </div>
      <div class="card">
        <h3>Opções Veganas</h3>
        <p>Sorbet de frutas feitos à base de água e polpa fresca.</p>
      </div>
      <div class="card">
        <h3>Horário</h3>
        <p>Aberto todos os dias, das 11h às 22h.</p>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home {
  text-align: center;
  padding-top: 60px;
}

.home h2 {
  font-size: 2.2rem;
  color: #d6336c;
  margin-bottom: 16px;
}

.home p {
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto 28px;
  line-height: 1.5;
}

.destaques {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 50px;
}

.card {
  background-color: #ffffff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(255, 107, 157, 0.15);
}

.card h3 {
  color: #d6336c;
  margin-bottom: 10px;
}

.card p {
  font-size: 0.95rem;
  margin-bottom: 0;
}
</style>
