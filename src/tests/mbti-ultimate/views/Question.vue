<template>
  <div class="mbti-question-container">
    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: `${(currentIndex / questions.length) * 100}%` }"></div>
    </div>
    <div class="progress-text">FILE {{ currentIndex + 1 }} / {{ questions.length }}</div>

    <transition name="fade-slide" mode="out-in">
      <div v-if="currentQuestion" :key="currentQuestion.id" class="question-wrapper">
        <h2 class="question-text">{{ currentQuestion.text }}</h2>
        
        <div class="options-list">
          <button 
            v-for="(option, idx) in currentQuestion.options" 
            :key="idx"
            class="option-btn"
            :class="{ 'selected': selectedIndex === idx }"
            @click="handleSelect(option, idx)"
            :disabled="isTransitioning"
          >
            <div class="option-content">
              <span class="option-letter">{{ String.fromCharCode(65 + idx) }}</span>
              <span class="option-text">{{ option.text }}</span>
            </div>
            <div class="select-glow" v-if="selectedIndex === idx"></div>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { testData } from '../data'

const router = useRouter()
const questions = testData.questions
const currentIndex = ref(0)
const selectedIndex = ref(null)
const isTransitioning = ref(false)

const currentQuestion = computed(() => questions[currentIndex.value])

// Keep track of total scores
const dimensions = {
  E_I: 0,
  S_N: 0,
  T_F: 0,
  J_P: 0
}

const handleSelect = (option, idx) => {
  if (isTransitioning.value) return
  
  selectedIndex.value = idx
  isTransitioning.value = true
  
  // Add scores
  for (const [key, val] of Object.entries(option.scores)) {
    dimensions[key] += val
  }
  
  // Wait for visual feedback, then proceed
  setTimeout(() => {
    if (currentIndex.value < questions.length - 1) {
      currentIndex.value++
      selectedIndex.value = null
      isTransitioning.value = false
    } else {
      // Calculate final result
      const resultId = testData.calculateResult(dimensions)
      
      // Navigate to result
      router.push({
        path: '/test/mbti-ultimate/result',
        query: {
          result: resultId,
          ...dimensions // pass dimensions for radar chart
        }
      })
    }
  }, 400) // 400ms delay for feedback
}
</script>

<style scoped>
.mbti-question-container {
  min-height: 100vh;
  background: #0F1322;
  color: #fff;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
}

.progress-bar {
  width: 100%;
  height: 2px;
  background: rgba(255, 255, 255, 0.1);
  margin-bottom: 1rem;
  position: relative;
}

.progress-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: #00F0FF;
  box-shadow: 0 0 10px #00F0FF;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-text {
  font-size: 0.7rem;
  color: rgba(0, 240, 255, 0.6);
  letter-spacing: 2px;
  text-align: right;
  margin-bottom: 3rem;
  font-family: monospace;
}

.question-wrapper {
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.question-text {
  font-size: 1.4rem;
  line-height: 1.6;
  font-weight: 500;
  margin-bottom: 3rem;
  color: #fff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: rgba(26, 26, 46, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  text-align: left;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.option-btn:hover:not(:disabled) {
  background: rgba(0, 240, 255, 0.05);
  border-color: rgba(0, 240, 255, 0.3);
  transform: translateX(4px);
}

.option-btn.selected {
  background: rgba(0, 240, 255, 0.1);
  border-color: #00F0FF;
  color: #fff;
  transform: scale(0.98);
}

.option-content {
  display: flex;
  position: relative;
  z-index: 2;
  line-height: 1.5;
}

.option-letter {
  font-weight: 800;
  color: #00F0FF;
  margin-right: 1.2rem;
  opacity: 0.8;
  font-family: monospace;
}

.select-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(0, 240, 255, 0.2) 0%, transparent 70%);
  z-index: 1;
  animation: flash 0.4s ease-out forwards;
}

@keyframes flash {
  0% { opacity: 0; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.1); }
}

/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
