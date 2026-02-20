<template>
  <div class="enneagram-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="abyss-gradient"></div>
        <div class="slow-ripple"></div>
        <div class="noise-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">NEURO-TRACE [ENNEAGRAM-ARCHIVE]</span>
        </div>
        
        <div class="identity-area">
          <div class="crystallized-graphic">
            <!-- Blur + Crystal Geometry -->
            <svg viewBox="0 0 200 200" class="crystal-svg">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <polygon points="100,20 160,80 100,180 40,80" fill="none" stroke="#EED2EE" stroke-width="1" filter="url(#glow)" opacity="0.6"/>
              <polygon points="100,40 140,90 100,160 60,90" fill="rgba(139,0,139,0.2)" stroke="#8B008B" stroke-width="2"/>
              <circle cx="100" cy="95" r="5" fill="#FFF" filter="url(#glow)"/>
            </svg>
            <div class="tagline-text">{{ resultData.tagline }}</div>
          </div>
        </div>

        <div class="result-identity">
          <div class="identity-stamp">
            {{ resultData.title }}
          </div>
          <div class="identity-prefix">九型人格底色: TYPE {{ resultData.id.replace('Type', '') }}</div>
        </div>
        
        <!-- Radar (Star-shaped for 9 points) -->
        <div class="data-bars-container">
           <svg viewBox="0 0 200 200" class="radar-map">
             <!-- 9 axes -->
             <line v-for="i in 9" :key="i"
                   x1="100" y1="100" 
                   :x2="100 + Math.sin((i*40)*Math.PI/180)*80" 
                   :y2="100 - Math.cos((i*40)*Math.PI/180)*80" 
                   stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
             <!-- The data polygon -->
             <polygon :points="radarPoints" fill="rgba(139,0,139,0.4)" stroke="#EED2EE" stroke-width="1"/>
           </svg>
        </div>
        
        <div class="glass-card">
          <div class="desc-text">{{ resultData.description }}</div>
          <div class="tags-row">
            <span class="tag" v-for="tag in resultData.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="poster-footer">
          <div class="footer-text">
            <div class="brand-slogan">直面你深层的潜意识恶兽</div>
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
        {{ isSaving ? '提取中...' : '保存潜意识光谱' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">重返深渊</button>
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

const resultId = route.query.result || 'Type5'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

// Grab scores for all 9 types
const typeScores = []
for (let i = 1; i <= 9; i++) {
  typeScores.push(Number(route.query[`Type${i}`]) || 0)
}

const radarPoints = computed(() => {
  let pts = []
  for (let i = 0; i < 9; i++) {
    const s = typeScores[i]
    // Base inner radius 10, max +80 based on score ranges (approx -5 to 10)
    const normalized = Math.max(10, Math.min(80, 20 + (s + 5) * 4))
    const angle = i * 40 // 360 / 9 = 40 degrees
    const x = 100 + Math.sin(angle * Math.PI / 180) * normalized
    const y = 100 - Math.cos(angle * Math.PI / 180) * normalized
    pts.push(`${x},${y}`)
  }
  return pts.join(' ')
})


const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#050505',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `ENNEAGRAM-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('提取光谱失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/enneagram-ultimate')
}
</script>

<style scoped>
.enneagram-result-container {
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
  box-shadow: 0 0 50px rgba(139, 0, 139, 0.3);
  background: #050505;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.abyss-gradient {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 40%, #2B003B 0%, #050505 80%);
}

.slow-ripple {
  position: absolute;
  top: 30%; left: 50%;
  width: 200%; height: 200%;
  background: repeating-radial-gradient(circle, transparent 0%, rgba(139,0,139,0.05) 5%, transparent 10%);
  transform: translate(-50%, -50%);
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.1"/%3E%3C/svg%3E');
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
  margin-bottom: 1rem;
  text-align: center;
}

.badge {
  font-family: monospace;
  font-size: 0.55rem;
  color: #cda8cd;
  letter-spacing: 2px;
  border-bottom: 1px solid rgba(139,0,139,0.5);
  padding-bottom: 5px;
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.crystallized-graphic {
  width: 100%;
  height: 180px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.crystal-svg {
  position: absolute;
  width: 100%;
  height: 100%;
  transform: scale(1.2);
}

.tagline-text {
  position: relative;
  font-family: "Georgia", serif;
  font-style: italic;
  font-size: 1.05rem;
  color: #FFF;
  text-align: center;
  padding: 0 2rem;
  line-height: 1.6;
  text-shadow: 0 0 10px #8B008B;
  letter-spacing: 1px;
}

.result-identity {
  margin: 1rem 0 1rem 0;
  text-align: center;
}

.identity-stamp {
  font-family: "Georgia", serif;
  font-size: 1.5rem;
  font-weight: normal;
  color: #EED2EE;
  text-shadow: 0 0 15px rgba(238,210,238,0.3);
  margin-bottom: 4px;
}

.identity-prefix {
  font-size: 0.65rem;
  color: #8B008B;
  font-family: monospace;
  letter-spacing: 2px;
}

.data-bars-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.radar-map {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: rgba(255,255,255,0.02);
}

.glass-card {
  margin-bottom: auto;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(10px);
  padding: 1rem;
  border: 1px solid rgba(139,0,139,0.2);
}

.desc-text {
  font-size: 0.75rem;
  color: #d8c0d8;
  line-height: 1.7;
  white-space: pre-wrap;
  text-align: justify;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
  justify-content: center;
}

.tag {
  font-size: 0.6rem;
  color: #EED2EE;
  border: 1px solid #8B008B;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1rem;
}

.brand-slogan {
  font-size: 0.65rem;
  color: #8B008B;
  font-weight: normal;
  letter-spacing: 1px;
}

.brand {
  font-size: 0.5rem;
  color: #555;
  font-family: monospace;
  margin-top: 4px;
}

.qr-placeholder {
  width: 38px;
  height: 38px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(139,0,139,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.4rem;
  color: #EED2EE;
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
  border-radius: 30px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  text-align: center;
  letter-spacing: 1px;
}

.save-btn {
  background: #8B008B;
  color: #FFF;
  box-shadow: 0 0 15px rgba(139,0,139,0.4);
}

.save-btn:hover:not(:disabled) {
  background: #A020F0;
  box-shadow: 0 0 25px rgba(139,0,139,0.6);
}

.retry-btn {
  background: transparent;
  color: #cda8cd;
  border-color: rgba(139,0,139,0.5);
}

.retry-btn:hover {
  background: rgba(139,0,139,0.1);
  color: #FFF;
}
</style>
