<template>
  <div class="triad-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="deep-night-bg"></div>
        <div class="glitch-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">LETHAL-THREAT-LEVEL // EXTREME</span>
        </div>
        
        <div class="identity-area">
          <div class="dark-totem">
            <!-- Sharp triangle / metallic aesthetic -->
            <svg viewBox="0 0 100 100" class="tri-svg" :style="{ transform: `rotate(${Math.abs(pScore)*5}deg)`}">
              <defs>
                <linearGradient id="blade" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#8a2387"/>
                  <stop offset="50%" stop-color="#e94057"/>
                  <stop offset="100%" stop-color="#f27121"/>
                </linearGradient>
              </defs>
              <polygon points="50,15 85,80 15,80" fill="none" stroke="url(#blade)" stroke-width="3" />
              <polygon points="50,25 75,75 25,75" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
              <circle cx="50" cy="58" r="8" fill="url(#blade)" />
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
          <div class="tri-row">
            <span class="label">冷血操控 (Mach)</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(mScore)}%`, background: '#8a2387' }"></div></div>
          </div>
          <div class="tri-row">
            <span class="label">深渊自恋 (Narc)</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(nScore)}%`, background: '#e94057' }"></div></div>
          </div>
          <div class="tri-row">
            <span class="label">病态冷酷 (Psyc)</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(pScore)}%`, background: '#f27121' }"></div></div>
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
            <div class="brand-slogan">解码你的暗黑危险系数</div>
            <div class="brand">TestMine Core Engine</div>
          </div>
          <div class="qr-placeholder">
            <div class="qr-mock">QR</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions">
      <button class="action-btn save-btn" @click="savePoster" :disabled="isSaving">
        {{ isSaving ? '铸造中...' : '揭示恶之花' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">再次审视</button>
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

const resultId = route.query.result || 'INNOCENT_PREY'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const mScore = Number(route.query.Machiavellianism) || 0;
const nScore = Number(route.query.Narcissism) || 0;
const pScore = Number(route.query.Psychopathy) || 0;

const mapScore = (val) => {
  let percent = ((val + 45) / 90) * 100;
  return Math.max(5, Math.min(95, percent));
}

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#0f0c29',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `DARK-TRIAD-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('图谱铸造失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/dark-triad-ultimate')
}
</script>

<style scoped>
.triad-result-container {
  min-height: 100vh;
  background: #000;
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
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.9);
  background: #0f0c29;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.deep-night-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, #1a1a1a 0%, #05081c 100%);
}

.glitch-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.02) 2px, rgba(255,255,255,0.02) 4px);
  mix-blend-mode: overlay;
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
  text-align: left;
}

.badge {
  font-family: monospace;
  font-size: 0.5rem;
  color: #e94057;
  letter-spacing: 1px;
  border-left: 2px solid #8a2387;
  padding-left: 6px;
  background: rgba(0,0,0,0.5);
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.dark-totem {
  width: 100%;
  height: 180px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tri-svg {
  position: absolute;
  width: 100%;
  height: 100%;
  transform-origin: center 58%;
  opacity: 0.8;
}

.tagline-text {
  position: relative;
  font-family: "Georgia", serif;
  font-weight: 900;
  font-size: 1.05rem;
  color: #FFF;
  text-align: center;
  padding: 0 1rem;
  line-height: 1.6;
  text-shadow: 0 2px 10px #000;
  letter-spacing: -0.5px;
  margin-top: 100px;
}

.result-identity {
  margin: 1rem 0 2rem 0;
  text-align: center;
}

.identity-stamp {
  font-size: 1.5rem;
  font-weight: 900;
  color: #FFF;
  letter-spacing: 1px;
  text-shadow: 0 0 10px rgba(233, 64, 87, 0.8);
}

.identity-prefix {
  font-size: 0.7rem;
  color: #888;
  margin-top: 5px;
  letter-spacing: 2px;
}

.data-bars-container {
  margin-bottom: 1.5rem;
}

.tri-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
}

.tri-row:last-child {
  margin-bottom: 0;
}

.label {
  width: 100px;
  font-size: 0.65rem;
  color: #CCC;
  font-family: monospace;
}

.track {
  flex: 1;
  height: 4px;
  background: rgba(255,255,255,0.1);
  border-radius: 2px;
  overflow: hidden;
}

.fill {
  height: 100%;
  border-radius: 2px;
}

.glass-card {
  margin-bottom: auto;
  border-top: 1px dashed rgba(255,255,255,0.2);
  padding-top: 1.5rem;
}

.desc-text {
  font-size: 0.75rem;
  color: #CCC;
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
  color: #FFF;
  border: 1px solid #555;
  background: rgba(0,0,0,0.5);
  padding: 0.2rem 0.5rem;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.brand-slogan {
  font-size: 0.65rem;
  color: #888;
}

.brand {
  font-size: 0.5rem;
  color: #555;
  font-family: monospace;
  margin-top: 4px;
}

.qr-placeholder {
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid rgba(255,255,255,0.2);
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.4rem;
  color: #666;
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
  padding: 1rem;
  font-size: 0.95rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  font-family: -apple-system, sans-serif;
  letter-spacing: 1px;
}

.save-btn {
  background: #24243e;
  border: 1px solid #8a2387;
  color: #FFF;
}

.save-btn:hover:not(:disabled) {
  background: #8a2387;
  border-color: #e94057;
}

.retry-btn {
  background: #111;
  color: #888;
}

.retry-btn:hover {
  background: #222;
  color: #FFF;
}
</style>
