<template>
  <div class="imposter-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="abyss-gradient"></div>
        <div class="scanline-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">ANALYSIS_COMPLETE</span>
        </div>
        
        <div class="identity-area">
          <div class="mask-graphic">
            <svg viewBox="0 0 100 100" class="mask-svg">
              <!-- Broken mask -->
              <path d="M20 50 A30 30 0 0 1 80 50 L80 80 L60 60 L40 85 L20 60 Z" fill="none" stroke="#00ff41" stroke-width="2" />
              <circle cx="35" cy="40" r="5" fill="#00ff41" opacity="0.8"/>
              <circle cx="65" cy="40" r="5" fill="#00ff41" opacity="0.3"/>
              <!-- Glitch line -->
              <line x1="10" y1="50" x2="90" y2="48" stroke="#00ff41" stroke-width="1" opacity="0.5"/>
              <line x1="20" y1="65" x2="80" y2="67" stroke="#00ff41" stroke-width="1" opacity="0.8"/>
            </svg>
            <div class="tagline-text">> {{ resultData.tagline }}</div>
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
            <span class="label">能力否定</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(cScore)}%`, background: '#00cc33' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">欺诈恐慌</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(fScore)}%`, background: '#00ff41' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">过劳防卫</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(oScore)}%`, background: '#00aa22' }"></div></div>
          </div>
        </div>
        
        <div class="terminal-card">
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
            <div class="qr-mock">[QR]</div>
          </div>
        </div>
      </div>
    </div>

    <div class="actions">
      <button class="action-btn save-btn" @click="savePoster" :disabled="isSaving">
        {{ isSaving ? 'DOWNLOADING...' : 'EXPORT_DIAGNOSIS' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">REBOOT_TEST</button>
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

const resultId = route.query.result || 'THE_HEALTHY_ACHIEVER'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const cScore = Number(route.query.CompetenceDenial) || 0;
const fScore = Number(route.query.FraudPanic) || 0;
const oScore = Number(route.query.OverworkDefense) || 0;

const mapScore = (val) => {
  let percent = ((val + 9) / 24) * 100; // offset negatives
  return Math.max(5, Math.min(95, percent));
}

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#000800',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `IMPOSTER-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('保存失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/imposter-syndrome-ultimate')
}
</script>

<style scoped>
.imposter-result-container {
  min-height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  font-family: 'Courier New', Courier, monospace;
}

.poster-wrapper {
  width: 100%;
  max-width: 400px;
  aspect-ratio: 9/16;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(0, 255, 65, 0.2);
  background: #000800;
  border: 1px solid rgba(0, 255, 65, 0.2);
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.abyss-gradient {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(180deg, #001a00 0%, #000800 100%);
}

.scanline-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%);
  background-size: 100% 4px;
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
  font-size: 0.6rem;
  color: #00ff41;
  letter-spacing: 1px;
  background: rgba(0, 255, 65, 0.1);
  padding: 0.2rem 0.5rem;
  border: 1px solid rgba(0, 255, 65, 0.3);
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.mask-graphic {
  width: 100%;
  height: 160px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.mask-svg {
  width: 80px;
  height: 80px;
  opacity: 0.8;
  margin-bottom: 1.5rem;
  filter: drop-shadow(0 0 5px rgba(0, 255, 65, 0.5));
}

.tagline-text {
  font-size: 0.8rem;
  color: #00cc33;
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
  font-weight: bold;
  color: #00ff41;
  letter-spacing: 2px;
  text-shadow: 0 0 8px rgba(0, 255, 65, 0.6);
}

.identity-prefix {
  font-size: 0.7rem;
  color: #00aa22;
  margin-top: 5px;
  letter-spacing: 3px;
}

.data-bars-container {
  margin-bottom: 1.5rem;
  border-left: 1px solid rgba(0, 255, 65, 0.3);
  padding-left: 1rem;
}

.bar-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
}

.label {
  width: 70px;
  font-size: 0.65rem;
  color: #00aa22;
}

.track {
  flex: 1;
  height: 4px;
  background: rgba(0, 255, 65, 0.1);
  overflow: hidden;
}

.fill {
  height: 100%;
  box-shadow: 0 0 5px rgba(0, 255, 65, 0.8);
}

.terminal-card {
  margin-bottom: auto;
  background: rgba(0, 20, 0, 0.6);
  border: 1px solid rgba(0, 255, 65, 0.3);
  padding: 1rem;
}

.desc-text {
  font-size: 0.7rem;
  color: #00cc33;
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
  color: #000;
  background: #00ff41;
  padding: 0.1rem 0.4rem;
  font-weight: bold;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.brand {
  font-size: 0.5rem;
  color: #006611;
}

.qr-placeholder {
  width: 35px;
  height: 35px;
  border: 1px dashed rgba(0, 255, 65, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.45rem;
  color: #00ff41;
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
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  border-radius: 0;
}

.save-btn {
  background: transparent;
  color: #00ff41;
  border: 1px solid #00ff41;
  box-shadow: 0 0 10px rgba(0, 255, 65, 0.2);
}

.save-btn:hover:not(:disabled) {
  background: rgba(0, 255, 65, 0.1);
  box-shadow: 0 0 15px rgba(0, 255, 65, 0.4);
}

.retry-btn {
  background: transparent;
  color: #00aa22;
  border: 1px solid #00aa22;
}

.retry-btn:hover {
  background: rgba(0, 255, 65, 0.05);
  color: #00ff41;
}
</style>
