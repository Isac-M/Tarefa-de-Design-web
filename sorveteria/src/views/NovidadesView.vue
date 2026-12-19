<template>
  <main class="container">
    <h2 class="titulo">Novidades e Avisos</h2>

    <!-- Formulário para adicionar novo item na lista (com persistência) -->
    <form class="form-novidade" @submit.prevent="adicionarNoticia">
      <input
        v-model="novoTitulo"
        type="text"
        placeholder="Título da novidade"
        required
      />
      <input
        v-model="novoTexto"
        type="text"
        placeholder="Descrição da novidade..."
        required
      />
      <button type="submit" class="btn">Adicionar</button>
    </form>

    <!-- Lista usando v-for exatamente como no exemplo da tarefa -->
    <ul class="lista-noticias">
      <li v-for="item in noticias" :key="item.id" class="card-noticia">
        <div>
          <strong>{{ item.titulo }}</strong> - {{ item.texto }}
        </div>
        <button class="btn-remover" @click="removerNoticia(item.id)">
          Remover
        </button>
      </li>
    </ul>
  </main>
</template>

<script setup>
import { ref, watch } from 'vue'

const STORAGE_KEY = 'sorveteria_noticias'

const noticiasPadrao = [
  { id: 1, titulo: 'Novo Sabor de Verão', texto: 'Chegou o sorbet de melancia com hortelã!' },
  { id: 2, titulo: 'Sexta do Cascão', texto: 'Na compra de 2 bolas, a casquinha artesanal é por nossa conta.' },
  { id: 3, titulo: 'Linha Sem Açúcar', texto: 'Agora temos opções zero açúcar nos sabores chocolate e morango.' },
  { id: 4, titulo: 'Horário de Fim de Semana', texto: 'Aos sábados e domingos abrimos até às 23h.' }
]

const salvos = localStorage.getItem(STORAGE_KEY)
const noticias = ref(salvos ? JSON.parse(salvos) : noticiasPadrao)

const novoTitulo = ref('')
const novoTexto = ref('')

watch(
  noticias,
  (novaLista) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista))
  },
  { deep: true }
)

function adicionarNoticia() {
  if (!novoTitulo.value.trim() || !novoTexto.value.trim()) return

  noticias.value.push({
    id: Date.now(),
    titulo: novoTitulo.value.trim(),
    texto: novoTexto.value.trim()
  })

  novoTitulo.value = ''
  novoTexto.value = ''
}

function removerNoticia(id) {
  noticias.value = noticias.value.filter((item) => item.id !== id)
}
</script>

<style scoped>
.titulo {
  text-align: center;
  color: #d6336c;
  margin-bottom: 24px;
  font-size: 2rem;
}

.form-novidade {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
  justify-content: center;
}

.form-novidade input {
  padding: 10px 14px;
  border: 1px solid #f3b8cc;
  border-radius: 8px;
  font-size: 0.95rem;
  flex: 1;
  min-width: 200px;
}

.lista-noticias {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-noticia {
  background-color: #ffffff;
  padding: 16px 20px;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(255, 107, 157, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.btn-remover {
  background-color: #ffe3ec;
  color: #c2255c;
  border: none;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.btn-remover:hover {
  background-color: #fcc2d7;
}
</style>
