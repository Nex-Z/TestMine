<template>
  <div class="family-question-container">
    <div class="heartbeat-pulse" :style="{ opacity: pulseOpacity }"></div>
    <div class="noise-overlay"></div>

    <div class="top-bar">
      <div class="progress-info">FILE {{ String(currentIndex + 1).padStart(2, '0') }} / {{ questions.length }}</div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${((currentIndex + 1) / questions.length) * 100}%` }"></div>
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
                <span class="option-letter">{{ String.fromCharCode(65 + idx) }}</span>
                <span class="option-text">{{ option.text }}</span>
              </div>
              <div class="blood-stain" v-if="selectedIndex === idx"></div>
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

// The heartbeat becomes stronger and faster as the test progresses
const pulseOpacity = computed(() => {
  return 0.05 + (currentIndex.value / questions.length) * 0.25;
})

const dimensions = {
  Attachment: 0,
  Independence: 0,
  Trauma: 0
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
        path: '/test/family-tie-ultimate/result',
        query: {
          result: resultId,
          ...dimensions
        }
      })
    }
  }, 700) // Slower, heavier transition
}
</script>

<style scoped>
.family-question-container {
  min-height: 100vh;
  background: #EFEFEF;
  color: #222;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.06"/%3E%3C/svg%3E');
  pointer-events: none;
  z-index: 1;
}

.heartbeat-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100vh;
  height: 100vh;
  background: radial-gradient(circle, rgba(139, 0, 0, 0.4) 0%, transparent 60%);
  border-radius: 50%;
  z-index: 0;
  pointer-events: none;
  animation: pulseBeat 2s ease-in-out infinite alternate;
  mix-blend-mode: multiply;
}

@keyframes pulseBeat {
  0% { transform: translate(-50%, -50%) scale(0.9); }
  100% { transform: translate(-50%, -50%) scale(1.1); }
}

.top-bar {
  position: relative;
  z-index: 2;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.progress-info {
  font-family: monospace;
  font-size: 0.85rem;
  color: #777;
  letter-spacing: 2px;
}

.progress-bar {
  flex: 1;
  height: 2px;
  background: rgba(0,0,0,0.1);
  position: relative;
}

.progress-fill {
  position: absolute;
  top: 0; left: 0; height: 100%;
  background: #8B0000;
  transition: width 0.5s ease;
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
  font-size: 1.4rem;
  line-height: 1.6;
  font-weight: 600;
  margin-bottom: 3rem;
  color: #111;
  font-family: "Georgia", serif;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-btn {
  background: #FFF;
  border: 1px solid #DDD;
  padding: 1.2rem 1.5rem;
  border-radius: 4px;
  color: #444;
  text-align: left;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.02);
}

.option-btn:hover:not(:disabled) {
  border-color: #999;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.option-btn.selected {
  border-color: #8B0000;
  color: #111;
  background: #FAFAFA;
}

.option-content {
  position: relative;
  z-index: 2;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.option-letter {
  font-family: monospace;
  font-weight: bold;
  color: #999;
  margin-top: 2px;
}

.option-btn.selected .option-letter {
  color: #8B0000;
}

.option-text {
  font-size: 1rem;
  line-height: 1.6;
}

.blood-stain {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: radial-gradient(circle, rgba(139,0,0,0.1) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  z-index: 1;
  animation: stainSpread 0.7s ease-out forwards;
}

@keyframes stainSpread {
  0% { width: 0; height: 0; opacity: 1; }
  100% { width: 120%; padding-bottom: 120%; opacity: 0; }
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.5s ease;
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
