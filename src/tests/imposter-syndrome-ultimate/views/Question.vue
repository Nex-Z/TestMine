<template>
  <div class="imposter-question-container">
    <div class="abyss-bg"></div>
    <div class="scanline-overlay"></div>

    <div class="top-bar">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
      <div class="progress-info">
        ANALYSIS_NODE [{{ String(currentIndex + 1).padStart(2, '0') }}/{{ questions.length }}] 
      </div>
    </div>

    <div class="question-content">
      <transition name="glitch-slide" mode="out-in">
        <div v-if="currentQuestion" :key="currentQuestion.id" class="question-wrapper">
          <h2 class="question-text">> {{ currentQuestion.text }}</h2>
          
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
                <span class="option-prefix">[{{ idx }}]</span>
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
  CompetenceDenial: 0,
  FraudPanic: 0,
  OverworkDefense: 0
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
        path: '/test/imposter-syndrome-ultimate/result',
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
.imposter-question-container {
  min-height: 100vh;
  background: #000800;
  color: #00aa22;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: 'Courier New', Courier, monospace;
  overflow-x: hidden;
  position: relative;
}

.abyss-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 10% 20%, #001a00 0%, transparent 60%),
              radial-gradient(circle at 90% 80%, #001100 0%, transparent 50%);
  z-index: 0;
  pointer-events: none;
}

.scanline-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%);
  background-size: 100% 4px;
  z-index: 1;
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
  font-size: 0.8rem;
  color: #00ff41;
  letter-spacing: 1px;
  text-shadow: 0 0 5px rgba(0, 255, 65, 0.5);
}

.progress-bar {
  width: 100%;
  height: 2px;
  background: rgba(0, 255, 65, 0.1);
}

.progress-fill {
  height: 100%;
  background: #00ff41;
  box-shadow: 0 0 8px rgba(0, 255, 65, 0.8);
  transition: width 0.3s cubic-bezier(0.2, 0, 0, 1);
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
  font-weight: bold;
  margin-bottom: 3rem;
  color: #00ff41;
  text-shadow: 0 0 6px rgba(0, 255, 65, 0.4);
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: rgba(0, 20, 0, 0.6);
  border: 1px solid rgba(0, 255, 65, 0.2);
  padding: 1.2rem;
  color: #00cc33;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
  font-family: inherit;
}

.option-btn:hover:not(:disabled) {
  background: rgba(0, 255, 65, 0.05);
  border-color: #00ff41;
  color: #00ff41;
}

.option-btn.selected {
  background: rgba(0, 255, 65, 0.15);
  border-color: #00ff41;
  color: #FFF;
  box-shadow: inset 0 0 15px rgba(0, 255, 65, 0.3);
}

.option-content {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.option-prefix {
  color: #00ff41;
  opacity: 0.6;
  font-weight: bold;
}

.option-text {
  font-size: 0.95rem;
  line-height: 1.5;
}

.glitch-slide-enter-active,
.glitch-slide-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.glitch-slide-enter-from {
  opacity: 0;
  transform: translateX(-10px) skewX(2deg);
}

.glitch-slide-leave-to {
  opacity: 0;
  transform: translateX(10px) skewX(-2deg);
}
</style>
