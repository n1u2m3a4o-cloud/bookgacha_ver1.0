<template>
  <div class="gacha-mode">
    <div class="container">
      <button class="back-button" @click="goBack">← 戻る</button>
      
      <h2 class="title">本ガチャを回す</h2>
      
      <div v-if="!selectedSubGenre" class="genre-selection">
        <p class="instruction">ジャンルを選んでください</p>
        <GenreSelector 
          @subgenre-selected="selectSubGenre"
          @back="goBack"
        />
      </div>

      <div v-else class="gacha-execution">
        <div class="selected-genre">
          <p>選択ジャンル: <strong>{{ selectedSubGenre }}</strong></p>
          <button class="change-button" @click="changeGenre">別のジャンルを選ぶ</button>
        </div>

        <div class="gacha-button-container">
          <button 
            class="gacha-button"
            @click="executeGacha"
            :disabled="isSpinning"
          >
            <span v-if="!isSpinning">🎲 本ガチャを回す</span>
            <span v-else class="spinning">🎲 ガチャ中...</span>
          </button>
        </div>

        <div v-if="selectedBook" class="result-section">
          <GachaResult 
            :book="selectedBook"
            @retry="retryGacha"
            @back="goBack"
            @end="endGacha"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { SubGenre, Book } from '../types';
import GenreSelector from './GenreSelector.vue';
import GachaResult from './GachaResult.vue';
import { initialBooks } from '../data/books';

const selectedSubGenre = ref<SubGenre | null>(null);
const selectedBook = ref<Book | null>(null);
const isSpinning = ref(false);

const emit = defineEmits<{
  'back': [];
  'end': [];
}>();

const selectSubGenre = (subGenre: SubGenre) => {
  selectedSubGenre.value = subGenre;
};

const changeGenre = () => {
  selectedSubGenre.value = null;
  selectedBook.value = null;
};

const executeGacha = () => {
  if (!selectedSubGenre.value) return;

  isSpinning.value = true;

  // スピンアニメーション
  setTimeout(() => {
    const booksBySubGenre = initialBooks.filter(
      book => book.subGenre === selectedSubGenre.value
    );

    if (booksBySubGenre.length > 0) {
      const randomIndex = Math.floor(Math.random() * booksBySubGenre.length);
      selectedBook.value = booksBySubGenre[randomIndex] || null;
    }

    isSpinning.value = false;
  }, 1500);
};

const retryGacha = () => {
  selectedBook.value = null;
  executeGacha();
};

const goBack = () => {
  emit('back');
};

const endGacha = () => {
  emit('end');
};
</script>

<style scoped>
.gacha-mode {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.back-button {
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid white;
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s ease;
  margin-bottom: 30px;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-5px);
}

.title {
  color: white;
  text-align: center;
  font-size: 2rem;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.instruction {
  color: white;
  text-align: center;
  font-size: 1.1rem;
  margin-bottom: 20px;
}

.selected-genre {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.selected-genre p {
  margin: 0;
  color: #333;
  font-size: 1.1rem;
}

.change-button {
  background: #f5576c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

.change-button:hover {
  background: #d63447;
  transform: scale(1.05);
}

.gacha-button-container {
  text-align: center;
  margin: 40px 0;
}

.gacha-button {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  border: none;
  border-radius: 50%;
  width: 150px;
  height: 150px;
  font-size: 2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.gacha-button:hover:not(:disabled) {
  transform: scale(1.1);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}

.gacha-button:active:not(:disabled) {
  transform: scale(0.95);
}

.gacha-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.result-section {
  margin-top: 30px;
}

@media (max-width: 600px) {
  .title {
    font-size: 1.5rem;
  }

  .selected-genre {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .gacha-button {
    width: 120px;
    height: 120px;
    font-size: 1.5rem;
  }
}
</style>
