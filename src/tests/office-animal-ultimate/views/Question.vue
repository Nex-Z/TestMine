<template>
  <div class="office-question-container">
    <div class="slash-bg-1" :style="{ transform: `rotate(-15deg) translateY(${currentIndex * 2}%)` }"></div>

    <div class="top-bar">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
      <div class="progress-info">
        <span class="danger-icon">⚠️</span> Q-{{ String(currentIndex + 1).padStart(2, '0') }} / {{ questions.length }}
      </div>
    </div>

    <div class="question-content">
      <transition name="cut-slide" mode="out-in">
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
                <div class="option-letter">{{ String.fromCharCode(65 + idx) }}</div>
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
  Politics: 0,
  Resilience: 0,
  Execution: 0
}

const handleSelect = (option, idx) => {
  if (isTransitioning.value) return
  
  selectedIndex.value = idx
  isTransitioning.value = true
  
  for (const [key, val] of Object.entries(option.scores)) {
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
        path: '/test/office-animal-ultimate/result',
        query: {
          result: resultId,
          ...dimensions
        }
      })
    }
  }, 450) // Sharp fast cut
}
</script>

<style scoped>
.office-question-container {
  min-height: 100vh;
  background: #0A0A0A;
  color: #FFF;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.slash-bg-1 {
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at center, rgba(29, 43, 100, 0.4) 0%, transparent 70%);
  z-index: 0;
  pointer-events: none;
  transition: transform 0.5s ease-out;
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
  font-size: 0.85rem;
  color: #F8CDDA;
  font-weight: bold;
}

.progress-bar {
  width: 100%;
  height: 4px;
  background: rgba(255,255,255,0.1);
}

.progress-fill {
  height: 100%;
  background: #8B0000;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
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
  font-size: 1.3rem;
  line-height: 1.6;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #FFF;
  border-left: 4px solid #8B0000;
  padding-left: 1rem;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.2rem;
  color: #DDD;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
}

.option-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateX(4px);
}

.option-btn.selected {
  background: #8B0000;
  border-color: #A00000;
  color: #FFF;
}

.option-content {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.option-letter {
  font-family: monospace;
  font-weight: 900;
  font-size: 1.2rem;
  color: #444;
}

.option-btn.selected .option-letter {
  color: rgba(255,255,255,0.5);
}

.option-text {
  font-size: 1rem;
  line-height: 1.5;
  margin-top: 2px;
}

.cut-slide-enter-active,
.cut-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.cut-slide-enter-from {
  opacity: 0;
  transform: translateX(50px) scale(0.95);
}

.cut-slide-leave-to {
  opacity: 0;
  transform: translateX(-50px) scale(0.95);
}
</style>
