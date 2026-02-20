<template>
  <div class="burnout-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="charcoal-bg"></div>
        <div class="ash-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">CRITICAL ERROR: BATTERY DEPLETED</span>
        </div>
        
        <div class="identity-area">
          <div class="dead-battery-graphic">
            <svg viewBox="0 0 100 100" class="battery-svg">
               <rect x="35" y="20" width="30" height="60" rx="4" fill="none" stroke="#555" stroke-width="2"/>
               <rect x="45" y="15" width="10" height="5" fill="#555" />
               <line x1="30" y1="40" x2="70" y2="60" stroke="#1c1e22" stroke-width="6"/> <!-- Crack -->
               <line x1="28" y1="38" x2="72" y2="62" stroke="#555" stroke-width="1"/>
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
            <span class="label">极度情绪耗竭</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(eScore)}%`, background: '#888' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">超冷去人性化</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(dScore)}%`, background: '#666' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">冰点低成就感</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(lScore)}%`, background: '#444' }"></div></div>
          </div>
        </div>
        
        <div class="glass-card">
          <div class="desc-text">{{ resultData.description }}</div>
          <div class="tags-row">
            <span class="tag" v-for="tag in resultData.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="poster-footer">
          <div class="footer-text">
            <div class="brand">TestMine Core Engine</div>
          </div>
          <div class="qr-placeholder">
            <div class="qr-mock">QR</div>
          </div>
        </div>
      </div>
    </div>

    <div class="actions">
      <button class="action-btn save-btn" @click="savePoster" :disabled="isSaving">
        {{ isSaving ? '保存中...' : '提取诊断报告' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">重新检测</button>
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

const resultId = route.query.result || 'EXHAUSTED_SOUL'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const eScore = Number(route.query.EmotionalExhaustion) || 0;
const dScore = Number(route.query.Depersonalization) || 0;
const lScore = Number(route.query.LowPersonalAccomplishment) || 0;

const mapScore = (val) => {
  let percent = (val / 45) * 100;
  return Math.max(5, Math.min(95, percent));
}

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#1c1e22',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `BURNOUT-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('保存失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/burnout-ultimate')
}
</script>

<style scoped>
.burnout-result-container {
  min-height: 100vh;
  background: #111;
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
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.8);
  background: #1c1e22;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.charcoal-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(180deg, #2a2a2a 0%, #111 100%);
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
  margin-bottom: 2rem;
  text-align: right;
}

.badge {
  font-family: monospace;
  font-size: 0.5rem;
  color: #7a7a7a;
  letter-spacing: 1px;
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.dead-battery-graphic {
  width: 100%;
  height: 160px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.battery-svg {
  width: 80px;
  height: 80px;
  opacity: 0.5;
  margin-bottom: 1rem;
}

.tagline-text {
  position: relative;
  font-size: 0.95rem;
  color: #AAA;
  text-align: center;
  padding: 0 1rem;
  line-height: 1.6;
}

.result-identity {
  margin: 1rem 0 2rem 0;
  text-align: center;
}

.identity-stamp {
  font-size: 1.4rem;
  font-weight: normal;
  color: #E0E0E0;
  letter-spacing: 1px;
}

.identity-prefix {
  font-size: 0.7rem;
  color: #666;
  margin-top: 5px;
  letter-spacing: 2px;
}

.data-bars-container {
  margin-bottom: 1.5rem;
}

.bar-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
}

.label {
  width: 90px;
  font-size: 0.6rem;
  color: #888;
  font-family: monospace;
}

.track {
  flex: 1;
  height: 3px;
  background: rgba(255,255,255,0.05);
  overflow: hidden;
}

.fill {
  height: 100%;
}

.glass-card {
  margin-bottom: auto;
  border-top: 1px solid #333;
  padding-top: 1.5rem;
}

.desc-text {
  font-size: 0.75rem;
  color: #888;
  line-height: 1.7;
  white-space: pre-wrap;
  text-align: justify;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
}

.tag {
  font-size: 0.6rem;
  color: #999;
  border: 1px solid #444;
  padding: 0.2rem 0.6rem;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.brand {
  font-size: 0.5rem;
  color: #444;
  font-family: monospace;
}

.qr-placeholder {
  width: 40px;
  height: 40px;
  border: 1px solid #444;
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.4rem;
  color: #555;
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
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #444;
  background: transparent;
  color: #AAA;
}

.save-btn:hover:not(:disabled) {
  background: #333;
  color: #FFF;
}

.retry-btn:hover {
  background: #222;
  color: #CCC;
}
</style>
