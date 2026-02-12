<template>
  <div class="genre-selector">
    <div class="container">
      <button class="back-button" @click="goBack">← 戻る</button>
      
      <h2 class="title">ジャンルを選んでください</h2>
      
      <div class="genre-grid">
        <button 
          v-for="(_, category) in genres"
          :key="category"
          class="genre-button"
          @click="selectCategory(category)"
          :class="{ active: selectedCategory === category }"
        >
          <div class="category-name">{{ category }}</div>
        </button>
      </div>

      <!-- サブジャンル選択 -->
      <div v-if="selectedCategory" class="subgenre-section">
        <h3 class="subgenre-title">{{ selectedCategory }}から選ぶ</h3>
        <div class="subgenre-grid">
          <button 
            v-for="subGenre in genres[selectedCategory]"
            :key="subGenre"
            class="subgenre-button"
            @click="selectSubGenre(subGenre)"
          >
            {{ subGenre }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { genres } from '../data/books';
import type { GenreCategory, SubGenre } from '../types';

const selectedCategory = ref<GenreCategory | null>(null);

const emit = defineEmits<{
  'subgenre-selected': [subGenre: SubGenre];
  'back': [];
}>();

const selectCategory = (category: GenreCategory) => {
  selectedCategory.value = selectedCategory.value === category ? null : category;
};

const selectSubGenre = (subGenre: SubGenre) => {
  emit('subgenre-selected', subGenre);
};

const goBack = () => {
  emit('back');
};
</script>

<style scoped>
.genre-selector {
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

.genre-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.genre-button {
  background: white;
  border: none;
  border-radius: 15px;
  padding: 30px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.3rem;
  font-weight: bold;
  color: #333;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.genre-button:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.genre-button.active {
  background: #ffd700;
  color: #333;
  transform: scale(1.05);
}

.category-name {
  font-size: 1.3rem;
}

.subgenre-section {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 30px;
  margin-top: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.subgenre-title {
  color: #333;
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 1.5rem;
  text-align: center;
}

.subgenre-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.subgenre-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 10px;
  padding: 15px;
  cursor: pointer;
  color: white;
  font-weight: bold;
  transition: all 0.3s ease;
}

.subgenre-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.subgenre-button:active {
  transform: translateY(-1px);
}

@media (max-width: 600px) {
  .title {
    font-size: 1.5rem;
  }

  .genre-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .subgenre-grid {
    grid-template-columns: 1fr;
  }
}
</style>
