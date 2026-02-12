<template>
  <div class="submission-complete">
    <div class="container">
      <div class="success-card">
        <div class="success-icon">✅</div>
        <h2 class="success-title">投稿完了しました！</h2>
        
        <div class="message-box">
          <p class="message">ご投稿ありがとうございます。</p>
          <p class="message-sub">本のおすすめをシェアしてくれてありがとう！</p>
          <p class="message-sub">管理者により確認後、ガチャに追加されます。</p>
        </div>

        <button class="return-button" @click="handleClose">
          🏠 トップにもどる
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  'close': [];
}>();

const handleClose = () => {
  emit('close');
};
</script>

<style scoped>
.submission-complete {
  min-height: 100vh;
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.container {
  max-width: 500px;
  width: 100%;
}

.success-card {
  background: white;
  border-radius: 20px;
  padding: 50px 30px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  text-align: center;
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

.success-icon {
  font-size: 5rem;
  margin-bottom: 20px;
  animation: bounce 0.6s ease-in-out;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

.success-title {
  color: #333;
  font-size: 2rem;
  margin: 0 0 30px 0;
}

.message-box {
  background: #f0f8f7;
  border-left: 4px solid #38ef7d;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.message {
  color: #333;
  font-size: 1.1rem;
  margin: 0 0 10px 0;
  font-weight: bold;
}

.message-sub {
  color: #666;
  font-size: 0.95rem;
  margin: 8px 0;
  line-height: 1.5;
}

.return-button {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
}

.return-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(17, 153, 142, 0.4);
}

.return-button:active {
  transform: translateY(0);
}

@media (max-width: 600px) {
  .success-card {
    padding: 40px 20px;
  }

  .success-icon {
    font-size: 4rem;
  }

  .success-title {
    font-size: 1.5rem;
  }

  .message {
    font-size: 1rem;
  }
}
</style>
