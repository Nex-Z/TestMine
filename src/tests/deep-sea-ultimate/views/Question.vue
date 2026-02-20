<template>
  <div class="deepsea-question-container" :style="{ backgroundColor: currentBgColor }">
    <div class="depth-meter">
      <div class="depth-label">DEPTH: {{ depthMeters }} M</div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ height: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
      </div>
    </div>

    <div class="question-content">
      <transition name="sink" mode="out-in">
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
                <span class="option-text">{{ option.text }}</span>
              </div>
              <div class="ripple" v-if="selectedIndex === idx"></div>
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
const depthMeters = computed(() => (currentIndex.value * 666 + 200)) // From 200m to ~10,000m depth

// Gradual darkening of background
const currentBgColor = computed(() => {
  const percent = currentIndex.value / (questions.length - 1);
  return `rgba(${26 * (1 - percent)}, ${47 * (1 - percent)}, ${76 * (1 - percent)}, 1)`; // Darkens from #1A2F4C to black
})

// Keep track of total scores
const dimensions = {
  Predation: 0,
  Coldness: 0,
  Isolation: 0
}

const handleSelect = (option, idx) => {
  if (isTransitioning.value) return
  
  selectedIndex.value = idx
  isTransitioning.value = true
  
  // Add scores
  for (const [key, val] of Object.entries(option.scores)) {
    dimensions[key] += val
  }
  
  // Slower transition for deep sea sinking feeling
  setTimeout(() => {
    if (currentIndex.value < questions.length - 1) {
      currentIndex.value++
      selectedIndex.value = null
      isTransitioning.value = false
    } else {
      const resultId = testData.calculateResult(dimensions)
      router.push({
        path: '/test/deep-sea-ultimate/result',
        query: {
          result: resultId,
          ...dimensions
        }
      })
    }
  }, 600) // 600ms immersive sinking delay
}
</script>

<style scoped>
.deepsea-question-container {
  min-height: 100vh;
  color: #E0E8F5;
  display: flex;
  padding: 2rem 1rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  transition: background-color 1s ease;
}

.depth-meter {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 1.5rem;
  padding-top: 2rem;
}

.depth-label {
  font-size: 0.75rem;
  font-family: monospace;
  color: #00D1FF;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.progress-bar {
  width: 4px;
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  position: relative;
  border-radius: 2px;
}

.progress-fill {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  background: #00D1FF;
  box-shadow: 0 0 10px #00D1FF;
  transition: height 1s ease-in-out;
  border-radius: 2px;
}

.question-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.question-wrapper {
  width: 100%;
  max-width: 600px;
}

.question-text {
  font-size: 1.3rem;
  line-height: 1.6;
  font-weight: normal;
  margin-bottom: 2.5rem;
  color: #fff;
  opacity: 0.95;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.option-btn {
  background: transparent;
  border: 1px solid rgba(0, 209, 255, 0.2);
  border-radius: 6px;
  padding: 1.2rem;
  color: rgba(224, 232, 245, 0.8);
  text-align: left;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;
}

.option-btn:hover:not(:disabled) {
  border-color: rgba(0, 209, 255, 0.6);
  background: rgba(0, 209, 255, 0.05);
}

.option-btn.selected {
  border-color: #00D1FF;
  background: rgba(0, 209, 255, 0.15);
  color: #fff;
}

.option-content {
  position: relative;
  z-index: 2;
  line-height: 1.5;
  font-size: 0.95rem;
}

.ripple {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: radial-gradient(circle, rgba(0,201,255,0.4) 0%, transparent 80%);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  z-index: 1;
  animation: sinkRipple 0.6s ease-out forwards;
}

@keyframes sinkRipple {
  0% { width: 0; height: 0; opacity: 1; }
  100% { width: 300px; height: 300px; opacity: 0; }
}

/* Sinking Transitions */
.sink-enter-active,
.sink-leave-active {
  transition: all 0.6s ease;
}

.sink-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
}

.sink-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(1.02);
  filter: blur(4px);
}
</style>
