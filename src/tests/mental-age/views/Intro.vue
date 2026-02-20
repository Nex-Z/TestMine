<template>
  <div class="intro-container">
    <div class="back-nav" @click="goBack">
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
    </div>

    <div class="intro-content">
      <div class="top-illustration">
        <div class="circle-bg"></div>
        <div class="icon">🧠</div>
      </div>
      
      <h1 class="title">{{ testData.title }}</h1>
      <p class="description">{{ testData.description }}</p>
      
      <div class="meta-info">
        <div class="meta-item">
          <span class="meta-label">题目数量</span>
          <span class="meta-value">{{ testData.questions.length }} 题</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">预计耗时</span>
          <span class="meta-value">约 5 分钟</span>
        </div>
      </div>
    </div>
    
    <div class="action-bar">
      <button class="btn-start" @click="startTest">开始测评</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { testData } from '../data.js';

const router = useRouter();

const goBack = () => {
  router.push('/');
};

const startTest = () => {
  // 清理之前的历史答题记录
  localStorage.removeItem('mental-age-ultimate-answers');
  router.push('/test/mental-age/q/1');
};
</script>

<style scoped>
.intro-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 30px 24px;
  background-color: var(--card-bg);
}

.back-nav {
  cursor: pointer;
  color: var(--text-muted);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(0,0,0,0.03);
  transition: all var(--transition-fast);
}

.back-nav:hover {
  background: rgba(0,0,0,0.06);
  color: var(--text-main);
}

.intro-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-top: -40px;
}

.top-illustration {
  position: relative;
  width: 120px;
  height: 120px;
  margin-bottom: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.circle-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--primary-color);
  opacity: 0.1;
  transform: scale(1.1);
}

.icon {
  font-size: 4rem;
  z-index: 1;
}

.title {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 16px;
}

.description {
  font-size: 1.05rem;
  color: var(--text-muted);
  max-width: 400px;
  line-height: 1.6;
  margin-bottom: 40px;
}

.meta-info {
  display: flex;
  gap: 30px;
  background: var(--bg-color);
  padding: 20px 30px;
  border-radius: var(--radius-lg);
}

.meta-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.meta-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.meta-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-color);
}

.action-bar {
  margin-top: auto;
  padding-top: 20px;
}

.btn-start {
  width: 100%;
  padding: 18px;
  border-radius: var(--radius-lg);
  background-color: var(--primary-color);
  color: white;
  font-size: 1.2rem;
  font-weight: 700;
  box-shadow: 0 10px 20px rgba(44, 62, 80, 0.2);
  transition: all var(--transition-normal);
}

.btn-start:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(44, 62, 80, 0.3);
  background-color: #34495e;
}

.btn-start:active {
  transform: translateY(1px);
}
</style>
