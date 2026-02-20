<template>
  <div class="sens-question-container">
    <div class="deep-sea-bg"></div>

    <div class="top-bar">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
      <div class="progress-info">
        WAVE [{{ String(currentIndex + 1).padStart(2, '0') }}/{{ questions.length }}] 
      </div>
    </div>

    <div class="question-content">
      <transition name="wave-fade" mode="out-in">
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
  SensoryOverload: 0,
  DeepEmpathy: 0,
  OverprocessingFatigue: 0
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
        path: '/test/high-sensitivity-ultimate/result',
        query: {
          result: resultId,
          ...dimensions
        }
      })
    }
  }, 500) // Slightly longer for the slow, ethereal transition
}
</script>

<style scoped>
.sens-question-container {
  min-height: 100vh;
  background: #001f3f;
  color: #e0faff;
  display: flex;
  flex-direction: column;
  padding: 2.5rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
  letter-spacing: 0.5px;
}

.deep-sea-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 10%, rgba(0, 128, 128, 0.4) 0%, transparent 60%),
              radial-gradient(circle at 50% 90%, rgba(0, 77, 77, 0.6) 0%, #001f3f 100%);
  z-index: 0;
  pointer-events: none;
}

.top-bar {
  position: relative;
  z-index: 2;
  margin-bottom: 3rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.8rem;
}

.progress-info {
  font-family: monospace;
  font-size: 0.75rem;
  color: #00ffff;
  font-weight: 300;
  letter-spacing: 2px;
  opacity: 0.8;
}

.progress-bar {
  width: 100%;
  height: 1px;
  background: rgba(0, 255, 255, 0.15);
}

.progress-fill {
  height: 1px;
  background: #00ffff;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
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
  line-height: 1.8;
  font-weight: 300;
  margin-bottom: 3.5rem;
  color: #ffffff;
  text-align: justify;
  text-shadow: 0 0 15px rgba(0, 255, 255, 0.1);
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.option-btn {
  background: rgba(0, 31, 63, 0.4);
  border: 1px solid rgba(0, 255, 255, 0.1);
  padding: 1.4rem;
  color: #a0d8d8;
  text-align: left;
  border-radius: 2px;
  cursor: pointer;
  backdrop-filter: blur(5px);
  transition: all 0.3s ease;
  font-weight: 300;
}

.option-btn:hover:not(:disabled) {
  background: rgba(0, 255, 255, 0.05);
  border-color: rgba(0, 255, 255, 0.4);
  color: #e0faff;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.option-btn.selected {
  background: rgba(0, 255, 255, 0.1);
  border-color: #00ffff;
  color: #ffffff;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.15), inset 0 0 10px rgba(0, 255, 255, 0.05);
}

.option-text {
  font-size: 0.95rem;
  line-height: 1.6;
}

.wave-fade-enter-active,
.wave-fade-leave-active {
  transition: opacity 0.5s ease, filter 0.5s ease, transform 0.5s ease;
}

.wave-fade-enter-from {
  opacity: 0;
  filter: blur(4px);
  transform: translateY(10px);
}

.wave-fade-leave-to {
  opacity: 0;
  filter: blur(4px);
  transform: translateY(-10px);
}
</style>
