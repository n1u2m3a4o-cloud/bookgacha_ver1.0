<template>
  <div class="mode-selector">
    <div class="container">
      <h1 class="title">本ガチャへようこそ！</h1>
      <p class="subtitle">本との出会いを運命にゆだねる</p>
      
      <div class="mode-buttons">
        <button 
          class="mode-button gacha-button"
          @click="selectMode('gacha')"
          title="ガチャを回して、おすすめの本に出会おう"
        >
          <div class="icon">🎰</div>
          <div class="label">本ガチャを回す</div>
          <div class="description">おすすめの本に出会う</div>
        </button>
        
        <button 
          class="mode-button recommendation-button"
          @click="selectMode('recommendation')"
          title="あなたのおすすめの本を投稿しよう"
        >
          <div class="icon">✍️</div>
          <div class="label">おすすめを投稿</div>
          <div class="description">本の魅力を共有する</div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppMode } from '../types';

const emit = defineEmits<{
  'mode-selected': [mode: Exclude<AppMode, 'selection'>];
}>();

const selectMode = (mode: Exclude<AppMode, 'selection'>) => {
  emit('mode-selected', mode);
};
</script>

<style scoped>
.mode-selector {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.container {
  text-align: center;
  max-width: 600px;
  width: 100%;
}

.title {
  font-size: 3rem;
  color: white;
  margin: 0 0 10px 0;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 50px 0;
}

.mode-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-top: 40px;
}

.mode-button {
  background: white;
  border: none;
  border-radius: 20px;
  padding: 40px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.mode-button:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.mode-button:active {
  transform: translateY(-2px);
}

.icon {
  font-size: 4rem;
}

.label {
  font-size: 1.3rem;
  font-weight: bold;
  color: #333;
}

.description {
  font-size: 0.9rem;
  color: #666;
}

.gacha-button:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.gacha-button:hover .label,
.gacha-button:hover .description {
  color: white;
}

.recommendation-button:hover {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.recommendation-button:hover .label,
.recommendation-button:hover .description {
  color: white;
}

@media (max-width: 600px) {
  .title {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .mode-buttons {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .mode-button {
    padding: 30px 15px;
  }

  .icon {
    font-size: 3rem;
  }

  .label {
    font-size: 1.1rem;
  }

  .description {
    font-size: 0.85rem;
  }
}
</style>
