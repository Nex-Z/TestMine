<template>
  <div class="mbti-result-container">
    
    <!-- The Poster Node for html2canvas to capture -->
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg"></div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">MBTI-ULTIMATE / NO.{{ Math.floor(Math.random() * 89999 + 10000) }}</span>
        </div>
        
        <!-- SVG Radar Chart -->
        <div class="radar-container">
          <svg viewBox="0 0 200 200" class="radar-svg">
            <!-- Grid Lines -->
            <polygon points="100,20 180,100 100,180 20,100" fill="none" stroke="rgba(0,240,255,0.1)" stroke-width="1"/>
            <polygon points="100,40 160,100 100,160 40,100" fill="none" stroke="rgba(0,240,255,0.1)" stroke-width="1"/>
            <polygon points="100,60 140,100 100,140 60,100" fill="none" stroke="rgba(0,240,255,0.1)" stroke-width="1"/>
            <polygon points="100,80 120,100 100,120 80,100" fill="none" stroke="rgba(0,240,255,0.2)" stroke-width="1"/>
            
            <!-- Axes -->
            <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(0,240,255,0.2)" stroke-width="1"/>
            <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(0,240,255,0.2)" stroke-width="1"/>
            
            <!-- Labels -->
            <text x="100" y="15" fill="rgba(255,255,255,0.6)" font-size="8" text-anchor="middle">外倾/内倾</text>
            <text x="185" y="103" fill="rgba(255,255,255,0.6)" font-size="8" text-anchor="start">实感/直觉</text>
            <text x="100" y="191" fill="rgba(255,255,255,0.6)" font-size="8" text-anchor="middle">理智/情感</text>
            <text x="15" y="103" fill="rgba(255,255,255,0.6)" font-size="8" text-anchor="end">判断/感知</text>
            
            <!-- Data Polygon -->
            <polygon :points="radarPoints" fill="rgba(0, 240, 255, 0.2)" stroke="#00F0FF" stroke-width="2"/>
            
            <!-- Data Point Dots -->
            <circle :cx="plotPoints[0].x" :cy="plotPoints[0].y" r="3" fill="#fff" />
            <circle :cx="plotPoints[1].x" :cy="plotPoints[1].y" r="3" fill="#fff" />
            <circle :cx="plotPoints[2].x" :cy="plotPoints[2].y" r="3" fill="#fff" />
            <circle :cx="plotPoints[3].x" :cy="plotPoints[3].y" r="3" fill="#fff" />
          </svg>
        </div>

        <div class="result-identity">
          <h1 class="result-id">{{ resultData.id }}</h1>
          <h2 class="result-title">{{ resultData.title }}</h2>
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
            <div>测一测你是疯子还是天才？</div>
            <div class="brand">TestMine Psy-Archive</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions">
      <button class="action-btn save-btn" @click="savePoster" :disabled="isSaving">
        {{ isSaving ? '生成中...' : '保存潜意识档案' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">重新测试</button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { testData } from '../data'
import html2canvas from 'html2canvas'

const route = useRoute()
const router = useRouter()
const posterRef = ref(null)
const isSaving = ref(false)

const resultId = route.query.result || 'INTJ'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

// Radar Data Calculation
const E_I = Number(route.query.E_I) || 4;
const S_N = Number(route.query.S_N) || 2;
const T_F = Number(route.query.T_F) || -3;
const J_P = Number(route.query.J_P) || 5;

// Max expected score per axis is roughly 8
const calcRadius = (val) => {
  const ratio = Math.min(1, Math.max(0.2, Math.abs(val) / 8));
  return ratio * 80; // max radius is 80 (center 100, edge 20)
}

const plotPoints = computed(() => {
  const rTop = calcRadius(E_I);
  const rRight = calcRadius(S_N);
  const rBottom = calcRadius(T_F);
  const rLeft = calcRadius(J_P);
  
  return [
    { x: 100, y: 100 - rTop },
    { x: 100 + rRight, y: 100 },
    { x: 100, y: 100 + rBottom },
    { x: 100 - rLeft, y: 100 }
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
      backgroundColor: '#0F1322',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/png")
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `MBTI-ULTIMATE-${resultData.value.id}.png`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('海报生成失败，请重试')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/mbti-ultimate')
}
</script>

<style scoped>
.mbti-result-container {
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
  max-width: 400px; /* Poster vertical ratio */
  aspect-ratio: 9/16;
  background: linear-gradient(180deg, #0A0A16 0%, #16213E 100%);
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 240, 255, 0.15);
  border-radius: 12px;
  border: 1px solid rgba(0, 240, 255, 0.2);
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: 
    radial-gradient(circle at 50% 30%, rgba(0, 240, 255, 0.15) 0%, transparent 50%),
    linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%);
  z-index: 0;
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
  margin-bottom: 1.5rem;
}

.badge {
  font-family: monospace;
  font-size: 0.65rem;
  color: #00F0FF;
  letter-spacing: 1px;
  opacity: 0.8;
  border-left: 2px solid #00F0FF;
  padding-left: 8px;
}

.radar-container {
  width: 100%;
  height: 180px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1rem;
}

.radar-svg {
  width: 100%;
  max-width: 200px;
  height: auto;
  filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.4));
}

.result-identity {
  text-align: center;
  margin-bottom: 1rem;
}

.result-id {
  font-size: 3.5rem;
  font-weight: 900;
  color: #fff;
  margin: 0;
  line-height: 1;
  background: linear-gradient(135deg, #FFF 0%, #A5C9FF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 4px;
}

.result-title {
  font-size: 1.2rem;
  color: #00F0FF;
  margin: 0.5rem 0 0;
  letter-spacing: 2px;
}

.tagline {
  font-size: 1.1rem;
  font-weight: bold;
  font-style: italic;
  color: #fff;
  text-align: center;
  margin: 1.5rem 0;
  line-height: 1.4;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.2rem;
  margin-bottom: auto;
}

.desc-text {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
  white-space: pre-wrap;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.tag {
  font-size: 0.7rem;
  background: rgba(0, 240, 255, 0.1);
  color: #00F0FF;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
}

.poster-footer {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px dashed rgba(255, 255, 255, 0.15);
}

.qr-placeholder {
  width: 45px;
  height: 45px;
  background: #fff;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.6rem;
  color: #000;
  font-weight: bold;
}

.footer-text {
  flex: 1;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

.brand {
  color: #00F0FF;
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
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.save-btn {
  background: #00F0FF;
  color: #000;
}

.save-btn:hover:not(:disabled) {
  background: #00D0E0;
  transform: translateY(-2px);
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.retry-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.retry-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
