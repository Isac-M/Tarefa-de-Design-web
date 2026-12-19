<template>
  <main class="container">
    <h2 class="titulo">Nossos Sabores</h2>
    <div class="grid-sabores">
      <div class="sabor-card" v-for="sabor in sabores" :key="sabor.id">
        <span class="emoji">{{ sabor.emoji }}</span>
        <h3>{{ sabor.nome }}</h3>
        <p>{{ sabor.descricao }}</p>
        <span class="preco">R$ {{ sabor.preco }}</span>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: 'SaboresView',
  data() {
    return {
      sabores: [
        { id: 1, nome: 'Morango Silvestre', descricao: 'Feito com morangos frescos e toque de creme.', preço: '12,00' },
        { id: 2, nome: 'Chocolate Belga', descricao: 'Cremoso e intenso, com gotas de chocolate meio amargo.', preço: '14,00' },
        { id: 3, nome: 'Manga (Vegano)', descricao: 'Sorbet refrescante de manga madura.', preço: '11,00' },
        { id: 4, nome: 'Coco Queimado', descricao: 'Clássico cremoso com lascas de coco caramelizado.', preço: '12,00' },
        { id: 5, nome: 'Limão Siciliano', descricao: 'Leve, cítrico e perfeito para dias quentes.', preço: '11,00' },
        { id: 6, nome: 'Pistache', descricao: 'Receita italiana tradicional com pistache torrado.', preço: '16,00' }
      ]
    }
  }
}
</script>

<style scoped>
.titulo {
  text-align: center;
  color: #d6336c;
  margin-bottom: 32px;
  font-size: 2rem;
}

.grid-sabores {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.sabor-card {
  background-color: #ffffff;
  padding: 24px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(255, 107, 157, 0.15);
}

.emoji {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 10px;
}

.sabor-card h3 {
  margin-bottom: 8px;
  color: #3d2c2e;
}

.sabor-card p {
  font-size: 0.9rem;
  margin-bottom: 14px;
  color: #665052;
}

.preco {
  display: inline-block;
  font-weight: bold;
  color: #d6336c;
  font-size: 1.1rem;
}
</style>
