<template>
  <div class="gacha-result">
    <div class="container">
      <button class="back-button" @click="goBack">← 戻る</button>
      
      <div v-if="book" class="result-card">
        <h2 class="result-title">🎉 本ガチャ結果 🎉</h2>
        
        <div class="book-info">
          <div class="book-cover">📚</div>
          <div class="book-details">
            <h3 class="book-name">{{ book.title }}</h3>
            <div class="category-badge">
              <span class="main-genre">{{ book.category }}</span>
              <span class="sub-genre">{{ book.subGenre }}</span>
            </div>
            
            <div class="recommendation-section">
              <h4>おすすめコメント</h4>
              <p class="recommendation-comment">{{ book.recommendationComment }}</p>
            </div>
            
            <div class="contributor-info">
              <p>紹介者: <strong>{{ book.contributor }}</strong></p>
            </div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="button retry-button" @click="retryGacha">
            🎲 もう一度回す
          </button>
          
          <a 
            v-if="book.purchaseLink"
            :href="book.purchaseLink"
            target="_blank"
            rel="noopener noreferrer"
            class="button purchase-button"
          >
            🛒 この本を購入する
          </a>
          
          <button class="button end-button" @click="endApp">
            👋 終了する
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Book } from '../types';

defineProps<{
  book: Book;
}>();

const emit = defineEmits<{
  'retry': [];
  'back': [];
  'end': [];
}>();

const retryGacha = () => {
  emit('retry');
};

const goBack = () => {
  emit('back');
};

const endApp = () => {
  emit('end');
};
</script>

<style scoped>
.gacha-result {
  min-height: 100vh;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  padding: 40px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  max-width: 700px;
  width: 100%;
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

.result-card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideIn 0.5s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.result-title {
  text-align: center;
  color: #333;
  font-size: 2rem;
  margin-top: 0;
  margin-bottom: 30px;
}

.book-info {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  align-items: flex-start;
}

.book-cover {
  font-size: 4rem;
  min-width: 100px;
  text-align: center;
}

.book-details {
  flex: 1;
}

.book-name {
  color: #333;
  margin: 0 0 15px 0;
  font-size: 1.5rem;
}

.category-badge {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.main-genre {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: bold;
}

.sub-genre {
  background: #f0f0f0;
  color: #333;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
}

.recommendation-section {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 15px;
  border-left: 4px solid #f5576c;
}

.recommendation-section h4 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.recommendation-comment {
  margin: 0;
  color: #555;
  line-height: 1.6;
  font-size: 0.95rem;
}

.contributor-info {
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 30px;
}

.button {
  padding: 15px;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  text-decoration: none;
  display: inline-block;
}

.retry-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.retry-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.purchase-button {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.purchase-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.4);
}

.end-button {
  background: #e0e0e0;
  color: #333;
}

.end-button:hover {
  background: #d0d0d0;
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .result-card {
    padding: 25px;
  }

  .result-title {
    font-size: 1.5rem;
  }

  .book-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .book-name {
    font-size: 1.3rem;
  }

  .category-badge {
    justify-content: center;
  }

  .button {
    width: 100%;
  }
}
</style>
