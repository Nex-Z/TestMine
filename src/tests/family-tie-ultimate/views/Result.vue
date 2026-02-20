<template>
  <div class="family-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="concrete-texture"></div>
        <div class="red-strings"></div>
        <div class="noise-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">TESTMINE ARCHIVE / FILE: TRAUMA-TRACE-003</span>
        </div>
        
        <!-- Marbled / Cracked Identity Area -->
        <div class="identity-area">
          <div class="crack-graphic">
            <svg viewBox="0 0 100 100" class="crack-svg">
              <!-- Procedural-ish crack lines based on damage -->
              <path :d="crackPath" fill="none" stroke="#8B0000" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div class="tagline-text">{{ resultData.tagline }}</div>
          </div>
        </div>

        <div class="result-identity">
          <div class="brackets">[</div>
          <h1 class="result-title">{{ resultData.title }}</h1>
          <div class="brackets">]</div>
        </div>
        
        <div class="data-bars">
          <div class="data-row">
            <div class="data-label">依恋断层 (ATT)</div>
            <div class="bar-bg"><div class="bar-fill" :style="{ width: `${mapScore(aScore)}%`, background: '#8B0000' }"></div></div>
          </div>
          <div class="data-row">
            <div class="data-label">精神依附 (IND)</div>
            <div class="bar-bg"><div class="bar-fill" :style="{ width: `${mapScore(iScore)}%`, background: '#555' }"></div></div>
          </div>
          <div class="data-row">
            <div class="data-label">创伤复现 (TRM)</div>
            <div class="bar-bg"><div class="bar-fill" :style="{ width: `${mapScore(tScore)}%`, background: '#222' }"></div></div>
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
            <div class="brand-slogan">解封你潜意识里的童年刺青</div>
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
        {{ isSaving ? '拓印中...' : '揭开创伤档案' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">重新审视</button>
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

const resultId = route.query.result || 'FRAGILE_DOLL'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const aScore = Number(route.query.Attachment) || 0;
const iScore = Number(route.query.Independence) || 0;
const tScore = Number(route.query.Trauma) || 0;

// Map scores from roughly -45 to 45 into a 0-100 percentage for bars
const mapScore = (val) => {
  let percent = ((val + 45) / 90) * 100;
  return Math.max(5, Math.min(95, percent));
}

// Generate slightly randomized crack paths SVG
const crackPath = computed(() => {
  // Higher trauma or lower attachment makes the path longer/more jagged
  const complexity = Math.max(2, Math.floor(Math.abs(tScore) / 5) + Math.floor(Math.abs(aScore) / 5));
  let path = 'M 50 0 ';
  let currY = 0;
  for (let i = 0; i < complexity; i++) {
    currY += 100 / complexity;
    const xOffset = 50 + (Math.random() - 0.5) * 40;
    path += `L ${xOffset} ${currY} `;
  }
  return path;
})

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#EFEFEF',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `TRAUMA-TRACE-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('档案拓印失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/family-tie-ultimate')
}
</script>

<style scoped>
.family-result-container {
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
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.9);
  background: #EFEFEF;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.concrete-texture {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, #F9F9F9 0%, #D5D5D5 100%);
}

.red-strings {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: 
    linear-gradient(45deg, transparent 48%, rgba(139,0,0,0.05) 49%, rgba(139,0,0,0.05) 51%, transparent 52%),
    linear-gradient(-45deg, transparent 20%, rgba(139,0,0,0.03) 21%, rgba(139,0,0,0.03) 23%, transparent 24%);
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.1"/%3E%3C/svg%3E');
  mix-blend-mode: multiply;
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
  margin-bottom: 1rem;
  text-align: center;
}

.badge {
  font-family: monospace;
  font-size: 0.55rem;
  color: #777;
  letter-spacing: 2px;
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.crack-graphic {
  width: 100%;
  height: 140px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.crack-svg {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0.6;
}

.tagline-text {
  position: relative;
  font-family: "Georgia", serif;
  font-size: 1.1rem;
  font-weight: bold;
  font-style: italic;
  color: #8B0000;
  text-align: center;
  padding: 0 1rem;
  line-height: 1.5;
  text-shadow: 2px 2px 0px #FFF, -1px -1px 0px rgba(255,255,255,0.8);
}

.result-identity {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 1.5rem 0;
}

.brackets {
  font-size: 2rem;
  color: #999;
  font-family: monospace;
  font-weight: 300;
}

.result-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: #222;
  margin: 0;
  line-height: 1.2;
  letter-spacing: -0.5px;
}

.data-bars {
  margin-bottom: 1.5rem;
  padding: 1rem 0;
  border-top: 1px dashed #CCC;
  border-bottom: 1px dashed #CCC;
}

.data-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
}

.data-row:last-child {
  margin-bottom: 0;
}

.data-label {
  width: 90px;
  font-size: 0.65rem;
  font-family: monospace;
  color: #555;
  text-align: right;
  padding-right: 0.5rem;
}

.bar-bg {
  flex: 1;
  height: 4px;
  background: #E0E0E0;
  border-radius: 2px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 2px;
}

.glass-card {
  margin-bottom: auto;
}

.desc-text {
  font-size: 0.75rem;
  color: #444;
  line-height: 1.8;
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
  font-size: 0.65rem;
  background: #E0E0E0;
  color: #333;
  padding: 0.2rem 0.5rem;
  font-family: monospace;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1.5rem;
  border-top: 2px solid #222;
  padding-top: 1rem;
}

.footer-text {
  text-align: left;
}

.brand-slogan {
  font-size: 0.7rem;
  color: #222;
  font-weight: bold;
}

.brand {
  font-size: 0.55rem;
  color: #888;
  font-family: monospace;
  margin-top: 2px;
}

.qr-placeholder {
  width: 35px;
  height: 35px;
  background: #FFF;
  border: 1px solid #CCC;
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.4rem;
  color: #999;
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
  border-radius: 4px;
  font-size: 0.95rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  font-family: -apple-system, sans-serif;
  letter-spacing: 1px;
}

.save-btn {
  background: #8B0000;
  color: #FFF;
}

.save-btn:hover:not(:disabled) {
  background: #A00000;
}

.retry-btn {
  background: #333;
  color: #FFF;
}

.retry-btn:hover {
  background: #444;
}
</style>
