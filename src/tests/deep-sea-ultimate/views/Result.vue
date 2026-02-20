<template>
  <div class="deepsea-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="abyss-gradient"></div>
        <div class="noise-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">ABYSS-ARCHIVE / NO.{{ Math.floor(Math.random() * 89999 + 10000) }}</span>
        </div>
        
        <!-- SVG Triangle Radar Chart -->
        <div class="radar-container">
          <svg viewBox="0 0 200 200" class="radar-svg">
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <!-- Grid Lines (Triangles) -->
            <polygon points="100,20 169,140 31,140" fill="none" stroke="rgba(0,209,255,0.05)" stroke-width="1"/>
            <polygon points="100,46 146,126 54,126" fill="none" stroke="rgba(0,209,255,0.1)" stroke-width="1"/>
            <polygon points="100,73 123,113 77,113" fill="none" stroke="rgba(0,209,255,0.15)" stroke-width="1"/>
            
            <!-- Axes -->
            <line x1="100" y1="100" x2="100" y2="20" stroke="rgba(0,209,255,0.2)" stroke-width="1"/>
            <line x1="100" y1="100" x2="169" y2="140" stroke="rgba(0,209,255,0.2)" stroke-width="1"/>
            <line x1="100" y1="100" x2="31" y2="140" stroke="rgba(0,209,255,0.2)" stroke-width="1"/>
            
            <!-- Labels -->
            <text x="100" y="15" fill="rgba(255,255,255,0.5)" font-size="7" text-anchor="middle">社交掠夺性</text>
            <text x="175" y="148" fill="rgba(255,255,255,0.5)" font-size="7" text-anchor="start">危机冷酷度</text>
            <text x="25" y="148" fill="rgba(255,255,255,0.5)" font-size="7" text-anchor="end">深渊耐受力</text>
            
            <!-- Data Polygon -->
            <polygon :points="radarPoints" fill="rgba(0, 209, 255, 0.15)" stroke="#00D1FF" stroke-width="1.5" filter="url(#glow)"/>
            
            <!-- Data Point Dots -->
            <circle :cx="plotPoints[0].x" :cy="plotPoints[0].y" r="2.5" fill="#fff" />
            <circle :cx="plotPoints[1].x" :cy="plotPoints[1].y" r="2.5" fill="#fff" />
            <circle :cx="plotPoints[2].x" :cy="plotPoints[2].y" r="2.5" fill="#fff" />
          </svg>
        </div>

        <div class="result-identity">
          <h1 class="result-title">{{ resultData.title }}</h1>
          <div class="subtitle">DEEP-SEA PREDATOR CATEGORY [{{ resultData.id }}]</div>
        </div>
        
        <div class="tagline">
          {{ resultData.tagline }}
        </div>
        
        <div class="glass-card">
          <div class="desc-text">{{ resultData.description }}</div>
          <div class="tags-row">
            <span class="tag" v-for="tag in resultData.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="poster-footer">
          <div class="qr-placeholder">
            <div class="qr-mock">QR</div>
          </div>
          <div class="footer-text">
            <div>你在几万米的深渊，是猎手还是残骸？</div>
            <div class="brand">TestMine Abyss-Archive</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions">
      <button class="action-btn save-btn" @click="savePoster" :disabled="isSaving">
        {{ isSaving ? '解码中...' : '提取深海诊断证明' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">重新下潜</button>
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

const resultId = route.query.result || 'DRAGONFISH'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[3])

// Radar Data Calculation
const pScore = Number(route.query.Predation) || 15;
const cScore = Number(route.query.Coldness) || 12;
const iScore = Number(route.query.Isolation) || 8;

// Map score (-10 to 30) to radius (10 to 80)
const calcRadius = (val) => {
  const baseR = 15;
  const mapped = baseR + Math.max(0, val) * 2.2;
  return Math.min(80, mapped);
}

const plotPoints = computed(() => {
  const rTop = calcRadius(pScore); // Top
  const rRight = calcRadius(cScore); // Bottom Right (+30 deg from horizontal)
  const rLeft = calcRadius(iScore);  // Bottom Left (+150 deg from horizontal)
  
  // Math: 
  // top = (100, 100 - r)
  // br = (100 + r * cos30, 100 + r * sin30) => cos30≈0.866, sin30=0.5
  // bl = (100 - r * cos30, 100 + r * sin30)
  
  return [
    { x: 100, y: 100 - rTop },
    { x: 100 + rRight * 0.866, y: 100 + rRight * 0.5 },
    { x: 100 - rLeft * 0.866, y: 100 + rLeft * 0.5 }
  ]
})

const radarPoints = computed(() => {
  return plotPoints.value.map(p => `${p.x},${p.y}`).join(' ')
})

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#050B14',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `ABYSS-ARCHIVE-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('提取诊断失败，深渊压力过大')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/deep-sea-ultimate')
}
</script>

<style scoped>
.deepsea-result-container {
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
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.9);
  border-radius: 4px; /* Harder edge, more authentic report feel */
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
  background: #050B14;
}

.abyss-gradient {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 100%, rgba(0, 209, 255, 0.1) 0%, transparent 60%);
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.05"/%3E%3C/svg%3E');
  mix-blend-mode: overlay;
}

.poster-content {
  position: relative;
  z-index: 1;
  height: 100%;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
}

.header {
  margin-bottom: 1rem;
}

.badge {
  font-family: monospace;
  font-size: 0.65rem;
  color: #00D1FF;
  letter-spacing: 2px;
  opacity: 0.7;
}

.radar-container {
  width: 100%;
  height: 180px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 0.5rem;
}

.radar-svg {
  width: 100%;
  max-width: 200px;
  height: auto;
}

.result-identity {
  text-align: center;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(0, 209, 255, 0.2);
  padding-bottom: 1rem;
}

.result-title {
  font-size: 2rem;
  font-weight: 800;
  color: #fff;
  margin: 0;
  line-height: 1.2;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
}

.subtitle {
  font-size: 0.7rem;
  font-family: monospace;
  color: rgba(0, 209, 255, 0.6);
  margin-top: 0.4rem;
  letter-spacing: 1px;
}

.tagline {
  font-size: 1.05rem;
  font-weight: bold;
  font-style: italic;
  color: #E0E8F5;
  text-align: center;
  margin: 0 0 1.5rem 0;
  line-height: 1.5;
  border-left: 2px solid #00D1FF;
  padding-left: 1rem;
}

.glass-card {
  padding: 0;
  margin-bottom: auto;
}

.desc-text {
  font-size: 0.8rem;
  color: #B0C4DE;
  line-height: 1.7;
  white-space: pre-wrap;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
}

.tag {
  font-size: 0.65rem;
  border: 1px solid rgba(0, 209, 255, 0.3);
  color: #00D1FF;
  padding: 0.2rem 0.5rem;
  font-family: monospace;
}

.poster-footer {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

.qr-placeholder {
  width: 40px;
  height: 40px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.3);
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.5rem;
  color: rgba(255,255,255,0.5);
}

.footer-text {
  flex: 1;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.4;
}

.brand {
  color: #00D1FF;
  font-family: monospace;
  margin-top: 2px;
}

.actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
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
  font-family: monospace;
}

.save-btn {
  background: #00D1FF;
  color: #050B14;
}

.save-btn:hover:not(:disabled) {
  background: #00E5FF;
}

.retry-btn {
  background: transparent;
  color: rgba(224, 232, 245, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.retry-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
