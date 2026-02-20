<template>
  <div class="burnout-question-container">
    <div class="dust-bg"></div>
    <div class="flicker-overlay"></div>

    <div class="top-bar">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
      <div class="progress-info">
        LOAD [{{ String(currentIndex + 1).padStart(2, '0') }}/{{ questions.length }}] 
      </div>
    </div>

    <div class="question-content">
      <transition name="fade-dust" mode="out-in">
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
  EmotionalExhaustion: 0,
  Depersonalization: 0,
  LowPersonalAccomplishment: 0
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
        path: '/test/burnout-ultimate/result',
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
.burnout-question-container {
  min-height: 100vh;
  background: #1c1e22;
  color: #CCC;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.dust-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 10% 20%, #2c2e33 0%, transparent 50%),
              radial-gradient(circle at 90% 80%, #22252a 0%, transparent 50%);
  z-index: 0;
  pointer-events: none;
}

.flicker-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.05);
  z-index: 0;
  pointer-events: none;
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
  color: #7a7a7a;
  letter-spacing: 1px;
}

.progress-bar {
  width: 100%;
  height: 2px;
  background: rgba(255,255,255,0.05);
}

.progress-fill {
  height: 100%;
  background: #7a7a7a;
  transition: width 0.3s ease;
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
  font-size: 1.15rem;
  line-height: 1.6;
  font-weight: normal;
  margin-bottom: 3rem;
  color: #E0E0E0;
  border-left: 2px solid #555;
  padding-left: 1.5rem;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: transparent;
  border: 1px solid #333;
  padding: 1.2rem;
  color: #888;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.option-btn:hover:not(:disabled) {
  background: rgba(255,255,255,0.02);
  border-color: #555;
  color: #CCC;
}

.option-btn.selected {
  background: #333;
  border-color: #7a7a7a;
  color: #E0E0E0;
}

.option-text {
  font-size: 0.95rem;
  line-height: 1.5;
}

.fade-dust-enter-active,
.fade-dust-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-dust-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-dust-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
