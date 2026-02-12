<template>
  <div class="recommendation-mode">
    <div class="container">
      <button class="back-button" @click="goBack">← 戻る</button>
      
      <h2 class="title">おすすめの本を投稿そうしよう</h2>

      <div v-if="!showConfirm" class="form-section">
        <form @submit.prevent="showConfirmation" class="recommendation-form">
          <div class="form-group">
            <label for="title">本のタイトル<span class="required">*</span></label>
            <input 
              id="title"
              v-model="form.title"
              type="text"
              placeholder="例: 〇〇の人"
              required
            />
          </div>

          <div class="form-group">
            <label for="category">ジャンル<span class="required">*</span></label>
            <select id="category" v-model="form.category" @change="form.subGenre = ''" required>
              <option value="">-- 選択してください --</option>
              <option value="小説">小説</option>
              <option value="教養">教養</option>
              <option value="実用">実用</option>
            </select>
          </div>

          <div v-if="form.category" class="form-group">
            <label for="subgenre">サブジャンル<span class="required">*</span></label>
            <select id="subgenre" v-model="form.subGenre" required>
              <option value="">-- 選択してください --</option>
              <option 
                v-for="subGenre in availableSubGenres"
                :key="subGenre"
                :value="subGenre"
              >
                {{ subGenre }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="reason">おすすめの理由<span class="required">*</span></label>
            <textarea 
              id="reason"
              v-model="form.reason"
              placeholder="この本を好きな理由や、読んで変わったことなどを教えてください"
              rows="6"
              required
            ></textarea>
          </div>

          <div class="form-group">
            <label for="snsname">SNSアカウント名（任意）</label>
            <input 
              id="snsname"
              v-model="form.snsAccountName"
              type="text"
              placeholder="例: @username"
            />
          </div>

          <button type="submit" class="submit-button">確認する</button>
        </form>
      </div>

      <div v-else class="confirm-section">
        <ConfirmScreen
          :data="form"
          @confirm="submitRecommendation"
          @edit="showConfirm = false"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { GenreCategory, SubGenre, Recommendation } from '../types';
import { genres } from '../data/books';
import ConfirmScreen from './ConfirmScreen.vue';

const form = ref({
  title: '',
  category: '' as GenreCategory | '',
  subGenre: '' as SubGenre | '',
  reason: '',
  snsAccountName: '',
});

const showConfirm = ref(false);

const emit = defineEmits<{
  'back': [];
  'submitted': [recommendation: Recommendation];
}>();

const availableSubGenres = computed(() => {
  if (form.value.category && form.value.category in genres) {
    return genres[form.value.category as GenreCategory];
  }
  return [];
});

const showConfirmation = () => {
  showConfirm.value = true;
};

const submitRecommendation = () => {
  const recommendation: Recommendation = {
    id: Date.now().toString(),
    title: form.value.title,
    category: form.value.category as GenreCategory,
    subGenre: form.value.subGenre as SubGenre,
    reason: form.value.reason,
    snsAccountName: form.value.snsAccountName || undefined,
    submittedAt: new Date(),
    status: 'pending',
  };

  // ローカルストレージに保存
  const existingRecommendations = JSON.parse(
    localStorage.getItem('recommendations') || '[]'
  );
  existingRecommendations.push(recommendation);
  localStorage.setItem('recommendations', JSON.stringify(existingRecommendations));

  emit('submitted', recommendation);
};

const goBack = () => {
  emit('back');
};
</script>

<style scoped>
.recommendation-mode {
  min-height: 100vh;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  padding: 40px 20px;
}

.container {
  max-width: 700px;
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

.form-section {
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.recommendation-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  color: #333;
  font-weight: bold;
  font-size: 0.95rem;
}

.required {
  color: #f5576c;
  margin-left: 4px;
}

input,
select,
textarea {
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #f5576c;
  background-color: #fff9fa;
}

textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-button {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
  padding: 15px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
}

.submit-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.4);
}

.submit-button:active {
  transform: translateY(0);
}

.confirm-section {
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

@media (max-width: 600px) {
  .title {
    font-size: 1.5rem;
  }

  .form-section {
    padding: 20px;
  }

  .recommendation-form {
    gap: 20px;
  }
}
</style>
