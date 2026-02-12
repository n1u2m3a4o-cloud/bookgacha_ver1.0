<template>
  <div class="confirm-screen">
    <h3 class="confirm-title">投稿内容の確認</h3>

    <div class="confirm-content">
      <div class="confirm-item">
        <label>本のタイトル</label>
        <p>{{ data.title }}</p>
      </div>

      <div class="confirm-item">
        <label>ジャンル</label>
        <p>{{ data.category }} > {{ data.subGenre }}</p>
      </div>

      <div class="confirm-item">
        <label>おすすめの理由</label>
        <p class="reason-text">{{ data.reason }}</p>
      </div>

      <div v-if="data.snsAccountName" class="confirm-item">
        <label>SNSアカウント名</label>
        <p>{{ data.snsAccountName }}</p>
      </div>
    </div>

    <div class="confirm-buttons">
      <button class="button edit-button" @click="goBack">
        ✏️ 編集する
      </button>
      <button class="button submit-button" @click="confirmSubmit">
        ✅ この内容で投稿する
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface RecommendationData {
  title: string;
  category: string;
  subGenre: string;
  reason: string;
  snsAccountName?: string;
}

defineProps<{
  data: RecommendationData;
}>();

const emit = defineEmits<{
  'edit': [];
  'confirm': [];
}>();

const goBack = () => {
  emit('edit');
};

const confirmSubmit = () => {
  emit('confirm');
};
</script>

<style scoped>
.confirm-screen {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.confirm-title {
  color: #333;
  margin: 0 0 20px 0;
  font-size: 1.3rem;
  text-align: center;
  border-bottom: 2px solid #f5576c;
  padding-bottom: 15px;
}

.confirm-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 10px;
}

.confirm-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.confirm-item label {
  color: #666;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: bold;
}

.confirm-item p {
  color: #333;
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
}

.reason-text {
  white-space: pre-wrap;
  word-wrap: break-word;
}

.confirm-buttons {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.button {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.edit-button {
  background: #e0e0e0;
  color: #333;
}

.edit-button:hover {
  background: #d0d0d0;
  transform: translateY(-2px);
}

.submit-button {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.submit-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.4);
}

.submit-button:active {
  transform: translateY(0);
}

@media (max-width: 600px) {
  .confirm-buttons {
    flex-direction: column;
  }
}
</style>
