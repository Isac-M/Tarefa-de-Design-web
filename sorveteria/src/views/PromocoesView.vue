<template>
  <main class="container">
    <h2 class="titulo">Promoções da Semana</h2>
    <div class="grid-promos">
      <div class="promo-card">
        <h3>Terça em Dobro</h3>
        <p>Compre 1 pote de 500ml e ganhe o segundo com 50% de desconto.</p>
        <span class="badge">Toda terça</span>
      </div>
      <div class="promo-card">
        <h3>Combo Família</h3>
        <p>1 litro de sorvete artesanal + 4 casquinhas + 2 caldas por R$ 49,90.</p>
        <span class="badge">Todos os dias</span>
      </div>
      <div class="promo-card">
        <h3>Estudante</h3>
        <p>Apresente a carteirinha e ganhe 15% de desconto em qualquer tamanho.</p>
        <span class="badge">Seg a Qui</span>
      </div>
    </div>
  </main>
</template>

<script setup>
</script>

<style scoped>
.titulo {
  text-align: center;
  color: #d6336c;
  margin-bottom: 32px;
  font-size: 2rem;
}

.grid-promos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.promo-card {
  background-color: #ffffff;
  padding: 24px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(255, 107, 157, 0.15);
}

.promo-card h3 {
  color: #3d2c2e;
  margin-bottom: 10px;
}

.promo-card p {
  font-size: 0.95rem;
  color: #665052;
  margin-bottom: 16px;
}

.badge {
  display: inline-block;
  background-color: #ffe3ec;
  color: #d6336c;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 0.85rem;
}
</style>
