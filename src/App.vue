<script setup lang="ts">
import { ref } from 'vue';
import type { AppMode } from './types';
import ModeSelector from './components/ModeSelector.vue';
import GachaMode from './components/GachaMode.vue';
import RecommendationForm from './components/RecommendationForm.vue';
import SubmissionComplete from './components/SubmissionComplete.vue';

const currentMode = ref<AppMode>('selection');

const handleModeSelected = (mode: Exclude<AppMode, 'selection'>) => {
  currentMode.value = mode;
};

const handleBackToSelection = () => {
  currentMode.value = 'selection';
};

const handleGachaEnd = () => {
  currentMode.value = 'selection';
};

const handleSubmissionComplete = () => {
  currentMode.value = 'selection';
};
</script>

<template>
  <div class="app">
    <!-- モード選択画面 -->
    <ModeSelector 
      v-if="currentMode === 'selection'"
      @mode-selected="handleModeSelected"
    />

    <!-- ガチャモード -->
    <GachaMode 
      v-else-if="currentMode === 'gacha'"
      @back="handleBackToSelection"
      @end="handleGachaEnd"
    />

    <!-- おすすめ投稿モード -->
    <RecommendationForm 
      v-else-if="currentMode === 'recommendation'"
      @back="handleBackToSelection"
      @submitted="() => currentMode = 'submission-complete'"
    />

    <!-- 投稿完了画面 -->
    <SubmissionComplete 
      v-else-if="currentMode === 'submission-complete'"
      @close="handleSubmissionComplete"
    />
  </div>
</template>

<style scoped>
.app {
  width: 100%;
  min-height: 100vh;
}
</style>
