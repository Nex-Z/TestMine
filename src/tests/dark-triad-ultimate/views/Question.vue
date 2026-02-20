<template>
  <div class="triad-question-container">
    <div class="broken-bg"></div>

    <div class="top-bar">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
      <div class="progress-info">
        PHASE [{{ String(currentIndex + 1).padStart(2, '0') }}/{{ questions.length }}] 
      </div>
    </div>

    <div class="question-content">
      <transition name="shatter" mode="out-in">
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
  Machiavellianism: 0,
  Narcissism: 0,
  Psychopathy: 0
}

const handleSelect = (option, idx) => {
  if (isTransitioning.value) return
  
  selectedIndex.value = idx
  isTransitioning.value = true
  
  for (const [key, val] of Object.entries(option.scores)) {
    dimensions[key] += val
  }
  
  // Fast, metallic shatter transition
  setTimeout(() => {
    if (currentIndex.value < questions.length - 1) {
      currentIndex.value++
      selectedIndex.value = null
      isTransitioning.value = false
    } else {
      const resultId = testData.calculateResult(dimensions)
      router.push({
        path: '/test/dark-triad-ultimate/result',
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
.triad-question-container {
  min-height: 100vh;
  background: #0f0c29;
  color: #FFF;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.broken-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 10% 20%, rgba(138,35,135,0.15) 0%, transparent 50%),
              radial-gradient(circle at 90% 80%, rgba(233,64,87,0.1) 0%, transparent 50%);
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
  color: #e94057;
  font-weight: bold;
  letter-spacing: 1px;
}

.progress-bar {
  width: 100%;
  height: 2px;
  background: rgba(255,255,255,0.2);
}

.progress-fill {
  height: 100%;
  background: #8a2387;
  transition: width 0.2s ease-out;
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
  line-height: 1.6;
  font-weight: bold;
  margin-bottom: 3rem;
  color: #FFF;
  border-left: 2px solid #8a2387;
  padding-left: 1.5rem;
  text-shadow: 0 2px 4px #000;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: rgba(20, 20, 30, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.2rem;
  color: #CCC;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.option-btn:hover:not(:disabled) {
  background: rgba(138,35,135,0.2);
  border-color: rgba(233,64,87,0.5);
  color: #FFF;
  transform: translateX(8px);
}

.option-btn.selected {
  background: rgba(138,35,135,0.6);
  border-color: #e94057;
  color: #FFF;
  transform: scale(0.98);
}

.option-text {
  font-size: 0.95rem;
  line-height: 1.5;
}

/* Shatter transition */
.shatter-enter-active,
.shatter-leave-active {
  transition: all 0.3s cubic-bezier(0.5, 0, 0.2, 1);
}

.shatter-enter-from {
  opacity: 0;
  transform: translateX(40px) skewX(10deg);
}

.shatter-leave-to {
  opacity: 0;
  transform: translateX(-40px) skewX(-10deg);
}
</style>
