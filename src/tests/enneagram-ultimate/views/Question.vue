<template>
  <div class="enneagram-question-container">
    <div class="void-bg" :style="{ transform: `translate(-50%, -50%) scale(${0.8 + (currentIndex / length) * 0.4})` }"></div>
    <div class="noise-overlay"></div>

    <div class="top-bar">
      <div class="progress-info">
        DEPTH: -{{ (currentIndex * 600).toString().padStart(4, '0') }}M 
      </div>
      <div class="progress-dots">
        <div 
          v-for="i in questions.length" 
          :key="i"
          class="dot"
          :class="{ active: i - 1 <= currentIndex }"
        ></div>
      </div>
    </div>

    <div class="question-content">
      <transition name="sink-slide" mode="out-in">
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
const length = Object.keys(questions).length

const dimensions = {
  Type1: 0, Type2: 0, Type3: 0, Type4: 0, Type5: 0,
  Type6: 0, Type7: 0, Type8: 0, Type9: 0
}

const handleSelect = (option, idx) => {
  if (isTransitioning.value) return
  
  selectedIndex.value = idx
  isTransitioning.value = true
  
  for (const [key, val] of Object.entries(option.scores)) {
    dimensions[key] += val
  }
  
  // Heavily damped, slow transition
  setTimeout(() => {
    if (currentIndex.value < questions.length - 1) {
      currentIndex.value++
      selectedIndex.value = null
      isTransitioning.value = false
    } else {
      const resultId = testData.calculateResult(dimensions)
      router.push({
        path: '/test/enneagram-ultimate/result',
        query: {
          result: resultId,
          ...dimensions
        }
      })
    }
  }, 900)
}
</script>

<style scoped>
.enneagram-question-container {
  min-height: 100vh;
  background: #05000A;
  color: #EED2EE;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.void-bg {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 150vw;
  height: 150vw;
  background: radial-gradient(circle, rgba(139, 0, 139, 0.15) 0%, transparent 60%);
  z-index: 0;
  pointer-events: none;
  transition: transform 1.5s ease-in-out;
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.08"/%3E%3C/svg%3E');
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 1;
}

.top-bar {
  position: relative;
  z-index: 2;
  margin-bottom: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.progress-info {
  font-family: monospace;
  font-size: 0.8rem;
  color: #8B008B;
  letter-spacing: 2px;
}

.progress-dots {
  display: flex;
  gap: 6px;
}

.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(238, 210, 238, 0.2);
  transition: all 0.5s ease;
}

.dot.active {
  background: #EED2EE;
  box-shadow: 0 0 8px #8B008B;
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
  font-family: "Georgia", serif;
  font-size: 1.4rem;
  line-height: 1.7;
  font-weight: normal;
  margin-bottom: 3rem;
  color: #FFF;
  text-align: center;
  text-shadow: 0 0 20px rgba(139,0,139,0.5);
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.option-btn {
  background: transparent;
  border: 1px solid rgba(139, 0, 139, 0.3);
  padding: 1.5rem;
  border-radius: 12px;
  color: #cda8cd;
  text-align: center;
  cursor: pointer;
  position: relative;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  overflow: hidden;
}

.option-btn::before {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(180deg, rgba(139,0,139,0.2) 0%, transparent 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.option-btn:hover:not(:disabled) {
  border-color: rgba(238, 210, 238, 0.5);
  color: #FFF;
  transform: translateY(2px);
}

.option-btn:hover:not(:disabled)::before {
  opacity: 1;
}

.option-btn.selected {
  background: rgba(139, 0, 139, 0.4);
  border-color: #EED2EE;
  color: #FFF;
  transform: scale(0.98);
}

.option-text {
  position: relative;
  z-index: 2;
  font-size: 1rem;
  line-height: 1.6;
}

/* Sinking animation */
.sink-slide-enter-active {
  transition: all 0.8s cubic-bezier(0.1, 0.9, 0.2, 1);
}
.sink-slide-leave-active {
  transition: all 0.6s cubic-bezier(0.5, 0, 0.5, 1);
}

.sink-slide-enter-from {
  opacity: 0;
  transform: scale(1.05) translateY(-30px);
  filter: blur(10px);
}

.sink-slide-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(30px);
  filter: blur(10px);
}
</style>
