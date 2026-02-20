<template>
  <div class="question-container">
    <div class="header-nav">
      <div class="back-btn" @click="goBack" v-if="currentIndex > 0">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
      </div>
      <div class="back-btn" @click="goToIntro" v-else>
         <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </div>
      <div class="progress-indicator">
        <span class="current">{{ currentIndex + 1 }}</span>
        <span class="divider">/</span>
        <span class="total">{{ totalQuestions }}</span>
      </div>
    </div>

    <!-- ProgressBar -->
    <div class="progress-bar-container">
      <div class="progress-bar" :style="{ width: progressPercentage + '%' }"></div>
    </div>

    <div class="question-content-wrapper">
      <transition :name="transitionName" mode="out-in">
        <div :key="currentQuestion.id" class="question-box">
          <h2 class="question-title">{{ currentQuestion.text }}</h2>
          
          <div class="options-list">
            <button 
              v-for="(option, index) in currentQuestion.options" 
              :key="index"
              class="option-btn"
              :class="{ 'selected': isOptionSelected(option) }"
              @click="selectOption(option)"
              :disabled="isTransitioning"
            >
              <div class="option-content">
                <span class="option-text">{{ option.text }}</span>
              </div>
            </button>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { testData } from '../data.js';

const route = useRoute();
const router = useRouter();

const questions = testData.questions;
const rulesId = route.params.id;
const currentIndex = ref(parseInt(rulesId) - 1 || 0);
const totalQuestions = questions.length;
const answers = ref({});
const isTransitioning = ref(false);
const transitionName = ref('slide-up');

const currentQuestion = computed(() => questions[currentIndex.value] || questions[0]);
const progressPercentage = computed(() => ((currentIndex.value + 1) / totalQuestions) * 100);

onMounted(() => {
  const savedAnswers = localStorage.getItem('mental-age-ultimate-answers');
  if (savedAnswers) {
    try {
      answers.value = JSON.parse(savedAnswers);
    } catch (e) {
      answers.value = {};
    }
  }
});

const goBack = () => {
  if (currentIndex.value > 0) {
    transitionName.value = 'slide-down'; // Optionally add different animation for back
    currentIndex.value--;
    router.replace(`/test/mental-age/q/${currentIndex.value + 1}`);
  }
};

const goToIntro = () => {
  router.push('/test/mental-age');
};

const isOptionSelected = (option) => {
  const savedMatch = answers.value[currentQuestion.value.id];
  return savedMatch && JSON.stringify(savedMatch) === JSON.stringify(option.scores);
};

const selectOption = (option) => {
  if (isTransitioning.value) return;
  
  answers.value[currentQuestion.value.id] = option.scores;
  localStorage.setItem('mental-age-ultimate-answers', JSON.stringify(answers.value));
  
  isTransitioning.value = true;
  transitionName.value = 'slide-up';
  
  // 短暂延迟后进入下一题，给予用户点击反馈
  setTimeout(() => {
    if (currentIndex.value < totalQuestions - 1) {
      currentIndex.value++;
      router.replace(`/test/mental-age/q/${currentIndex.value + 1}`);
      isTransitioning.value = false;
    } else {
      // 答完最后一题
      router.push('/test/mental-age/result');
      isTransitioning.value = false;
    }
  }, 250); // 控制在300ms以内，非常不拖沓
};
</script>

<style scoped>
.question-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--card-bg);
}

.header-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
}

.back-btn {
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

.back-btn:hover {
  background: rgba(0,0,0,0.06);
  color: var(--text-main);
}

.progress-indicator {
  font-family: var(--font-family);
  font-weight: 700;
  color: var(--text-muted);
  font-size: 1.1rem;
}

.current {
  color: var(--primary-color);
  font-size: 1.3rem;
}

.divider {
  margin: 0 4px;
  font-weight: 400;
  opacity: 0.5;
}

.progress-bar-container {
  height: 4px;
  background-color: rgba(0,0,0,0.05);
  width: 100%;
}

.progress-bar {
  height: 100%;
  background-color: var(--primary-color);
  transition: width 0.3s ease;
}

.question-content-wrapper {
  flex: 1;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 40px 24px;
}

.question-box {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.question-title {
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--text-main);
  line-height: 1.4;
  margin-bottom: 40px;
  letter-spacing: -0.5px;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: auto;
  margin-bottom: 20px;
}

.option-btn {
  text-align: left;
  background: #ffffff;
  border: 2px solid rgba(0,0,0,0.06);
  padding: 20px 24px;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 6px rgba(0,0,0,0.02);
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
}

.option-btn:hover:not(:disabled) {
  border-color: rgba(44, 62, 80, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 8px 15px rgba(0,0,0,0.05);
}

.option-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.option-btn.selected {
  border-color: var(--primary-color);
  background-color: rgba(44, 62, 80, 0.04);
}

.option-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.option-letter {
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--primary-color);
  opacity: 0.7;
}

.option-text {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--text-main);
  line-height: 1.5;
}

/* 动效补充 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  position: absolute;
  width: calc(100% - 48px); /* Account for padding */
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-30px) scale(0.98);
}

.slide-down-leave-to {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
}

/* 调整 default slide-up for question box */
.slide-up-enter-active,
.slide-up-leave-active {
  width: calc(100% - 48px); /* Account for padding */
}
</style>
