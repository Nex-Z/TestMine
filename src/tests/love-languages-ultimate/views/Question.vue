<template>
  <div class="love-question-container">
    <div class="warm-bg"></div>
    <div class="heartbeat-pulse"></div>

    <div class="top-bar">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
      <div class="progress-info">
        SIGNAL [{{ String(currentIndex + 1).padStart(2, '0') }}/{{ questions.length }}] 
      </div>
    </div>

    <div class="question-content">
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
                <div class="option-text">{{ option.text }}</div>
              </div>
            </button>
          </div>
        </div>
      </transition>
    </div>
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

const dimensions = {
  WordsOfAffirmation: 0,
  QualityTime: 0,
  ReceivingGifts: 0,
  ActsOfService: 0,
  PhysicalTouch: 0
}

const handleSelect = (option, idx) => {
  if (isTransitioning.value) return
  
  selectedIndex.value = idx
  isTransitioning.value = true
  
  for (const [key, val] of Object.entries(option.scores || {})) {
    dimensions[key] += val
  }
  
  setTimeout(() => {
    if (currentIndex.value < questions.length - 1) {
      currentIndex.value++
      selectedIndex.value = null
      isTransitioning.value = false
    } else {
      const resultId = testData.calculateResult(dimensions)
      router.push({
        path: '/test/love-languages-ultimate/result',
        query: {
          result: resultId,
          ...dimensions
        }
      })
    }
  }, 400)
}
</script>

<style scoped>
.love-question-container {
  min-height: 100vh;
  background: #ffeacc;
  color: #5a3d42;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.warm-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 80% 20%, #ff9a9e 0%, transparent 50%),
              radial-gradient(circle at 20% 80%, #fecfef 0%, transparent 50%);
  z-index: 0;
  pointer-events: none;
  opacity: 0.6;
}

.heartbeat-pulse {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 100vw; height: 100vw;
  background: radial-gradient(circle, rgba(255,154,158,0.05) 0%, transparent 50%);
  animation: pulse-light 2.5s infinite ease-in-out;
  pointer-events: none;
  z-index: 1;
}

@keyframes pulse-light {
  0%, 100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.5; }
  15%, 45% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.8; }
  30% { transform: translate(-50%, -50%) scale(0.98); opacity: 0.6; }
}

.top-bar {
  position: relative;
  z-index: 2;
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.progress-info {
  font-family: monospace;
  font-size: 0.75rem;
  color: #d1516e;
  letter-spacing: 1px;
}

.progress-bar {
  width: 100%;
  height: 3px;
  background: rgba(209, 81, 110, 0.1);
  border-radius: 2px;
}

.progress-fill {
  height: 100%;
  background: #ff758c;
  border-radius: 2px;
  transition: width 0.3s ease;
  box-shadow: 0 0 8px rgba(255, 117, 140, 0.5);
}

.question-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 2;
}

.question-wrapper {
  width: 100%;
  max-width: 650px;
}

.question-text {
  font-size: 1.25rem;
  line-height: 1.5;
  font-weight: 600;
  margin-bottom: 3rem;
  color: #3b282c;
  border-left: 3px solid #ff758c;
  padding-left: 1.5rem;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 154, 158, 0.3);
  padding: 1.2rem;
  color: #6a4a50;
  text-align: left;
  border-radius: 12px;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.option-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.8);
  border-color: #ff9a9e;
  transform: translateX(5px);
}

.option-btn.selected {
  background: #ff758c;
  border-color: #ff5e78;
  color: #FFF;
  box-shadow: 0 5px 15px rgba(255, 117, 140, 0.3);
}

.option-text {
  font-size: 1rem;
  line-height: 1.5;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
