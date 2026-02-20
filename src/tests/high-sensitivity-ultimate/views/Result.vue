<template>
  <div class="sens-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="aqua-gradient"></div>
        <div class="bio-particles-bg"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">SENSORY RESONANCE ANALYSIS</span>
        </div>
        
        <div class="identity-area">
          <div class="fluid-graphic">
            <svg viewBox="0 0 100 100" class="jelly-svg">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <ellipse cx="50" cy="40" rx="30" ry="20" fill="none" stroke="#00ffff" stroke-width="0.5" filter="url(#glow)" opacity="0.6"/>
              <ellipse cx="50" cy="40" rx="20" ry="12" fill="none" stroke="#e0faff" stroke-width="0.5" opacity="0.8"/>
              <path d="M 35 55 Q 50 80 65 55" fill="none" stroke="#00ffff" stroke-width="0.5" opacity="0.4"/>
              <path d="M 45 58 Q 50 90 55 58" fill="none" stroke="#00ffff" stroke-width="0.5" opacity="0.3"/>
            </svg>
            <div class="tagline-text">{{ resultData.tagline }}</div>
          </div>
        </div>

        <div class="result-identity">
          <div class="identity-stamp">
            [ {{ resultData.title.split('·')[1] || resultData.title }} ]
          </div>
          <div class="identity-prefix" v-if="resultData.title.includes('·')">{{ resultData.title.split('·')[0] }}</div>
        </div>
        
        <div class="data-bars-container">
          <div class="bar-row">
            <span class="label">感官超载</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(sScore)}%`, background: '#00ffff' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">深度共情</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(eScore)}%`, background: '#80ffff' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">过度内耗</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(oScore)}%`, background: '#40e0d0' }"></div></div>
          </div>
        </div>
        
        <div class="sea-card">
          <div class="desc-text">{{ resultData.description }}</div>
          <div class="tags-row">
            <span class="tag" v-for="tag in resultData.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="poster-footer">
          <div class="footer-text">
            <div class="brand">TestMine Resonance Engine</div>
          </div>
        </div>
      </div>
    </div>

    <div class="actions">
      <button class="action-btn save-btn" @click="savePoster" :disabled="isSaving">
        {{ isSaving ? 'SAVING...' : 'PRESERVE RESONANCE' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">RECALIBRATE</button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { testData } from '../data'
import html2canvas from 'html2canvas'

const route = useRoute()
const router = useRouter()
const posterRef = ref(null)
const isSaving = ref(false)

const resultId = route.query.result || 'SensoryOverload'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const sScore = Number(route.query.SensoryOverload) || 0;
const eScore = Number(route.query.DeepEmpathy) || 0;
const oScore = Number(route.query.OverprocessingFatigue) || 0;

const mapScore = (val) => {
  let percent = ((val + 9) / 24) * 100;
  return Math.max(5, Math.min(95, percent));
}

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#001f3f',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `SENSITIVITY-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('Failed to save')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/high-sensitivity-ultimate')
}
</script>

<style scoped>
.sens-result-container {
  min-height: 100vh;
  background: #000a14;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.poster-wrapper {
  width: 100%;
  max-width: 400px;
  aspect-ratio: 9/16;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 128, 128, 0.3);
  background: #001f3f;
  border-radius: 4px;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.aqua-gradient {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, #001f3f 0%, #004d4d 50%, #001a1a 100%);
}

.bio-particles-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: radial-gradient(rgba(0,255,255,0.4) 1px, transparent 1px);
  background-size: 30px 30px;
  opacity: 0.15;
}

.poster-content {
  position: relative;
  z-index: 1;
  height: 100%;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.header {
  margin-bottom: 1.5rem;
  text-align: right;
}

.badge {
  font-family: monospace;
  font-size: 0.5rem;
  color: #00ffff;
  letter-spacing: 2px;
  border-bottom: 1px solid rgba(0, 255, 255, 0.3);
  padding-bottom: 0.2rem;
  opacity: 0.8;
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.fluid-graphic {
  width: 100%;
  height: 150px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.jelly-svg {
  width: 100px;
  height: 100px;
  margin-bottom: 1rem;
}

.tagline-text {
  font-size: 0.8rem;
  color: #a0d8d8;
  text-align: center;
  padding: 0 1.5rem;
  line-height: 1.6;
  font-weight: 300;
  letter-spacing: 1px;
}

.result-identity {
  margin: 1rem 0 1.5rem 0;
  text-align: center;
}

.identity-stamp {
  font-size: 1.5rem;
  font-weight: 300;
  color: #ffffff;
  letter-spacing: 2px;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.4);
}

.identity-prefix {
  font-size: 0.75rem;
  color: #00ffff;
  margin-top: 5px;
  letter-spacing: 3px;
  font-weight: 300;
  opacity: 0.8;
}

.data-bars-container {
  margin-bottom: 1.2rem;
  background: rgba(0, 31, 63, 0.4);
  padding: 1rem;
  border-left: 1px solid rgba(0, 255, 255, 0.2);
}

.bar-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.6rem;
}

.bar-row:last-child {
  margin-bottom: 0;
}

.label {
  width: 60px;
  font-size: 0.65rem;
  color: #e0faff;
  font-weight: 300;
  letter-spacing: 1px;
}

.track {
  flex: 1;
  height: 2px;
  background: rgba(0, 255, 255, 0.1);
}

.fill {
  height: 100%;
  box-shadow: 0 0 8px rgba(0, 255, 255, 0.6);
}

.sea-card {
  margin-bottom: auto;
  background: rgba(0, 26, 26, 0.5);
  backdrop-filter: blur(8px);
  padding: 1rem;
  border: 1px solid rgba(0, 255, 255, 0.15);
}

.desc-text {
  font-size: 0.7rem;
  color: #b0e0e6;
  line-height: 1.7;
  white-space: pre-wrap;
  text-align: justify;
  font-weight: 300;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
}

.tag {
  font-size: 0.55rem;
  color: #001f3f;
  background: rgba(0, 255, 255, 0.8);
  padding: 0.15rem 0.5rem;
  font-weight: bold;
  letter-spacing: 1px;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-top: 1.5rem;
}

.brand {
  font-size: 0.5rem;
  color: rgba(0, 255, 255, 0.4);
  font-family: monospace;
  letter-spacing: 1px;
}

.actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  width: 100%;
  max-width: 400px;
}

.action-btn {
  flex: 1;
  padding: 0.9rem;
  font-size: 0.85rem;
  font-weight: 300;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.save-btn {
  background: rgba(0, 255, 255, 0.1);
  color: #00ffff;
  border: 1px solid rgba(0, 255, 255, 0.4);
}

.save-btn:hover:not(:disabled) {
  background: rgba(0, 255, 255, 0.2);
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.3);
}

.retry-btn {
  background: transparent;
  color: #a0d8d8;
  border: 1px solid rgba(160, 216, 216, 0.3);
}

.retry-btn:hover {
  background: rgba(160, 216, 216, 0.1);
  color: #ffffff;
}
</style>
