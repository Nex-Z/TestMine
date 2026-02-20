<template>
  <div class="office-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="gradient-base"></div>
        <div class="noise-overlay"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">LEVEL 9 CLASSIFIED // OFFICE-SURVIVAL</span>
        </div>
        
        <div class="identity-area">
          <div class="totem-graphic">
            <!-- Gear/Crown abstract vector -->
            <svg viewBox="0 0 100 100" class="gear-svg" :style="{ opacity: (Math.abs(pScore) + Math.abs(eScore)) / 100 + 0.3 }">
              <path d="M50 10 L55 20 L65 15 L60 25 L75 25 L65 35 L80 40 L65 45 L85 55 L70 60 L80 75 L65 70 L60 85 L50 75 L40 85 L35 70 L20 75 L30 60 L15 55 L35 45 L20 40 L35 35 L25 25 L40 25 L35 15 L45 20 Z" fill="none" stroke="#8B0000" stroke-width="2" />
              <circle cx="50" cy="50" r="15" fill="none" stroke="#FFF" stroke-width="1" opacity="0.5"/>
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
          <!-- Highly unbalanced radar/bar logic -->
          <div class="radar-box">
             <div class="radar-row">
               <span>权力嗅觉</span>
               <div class="track"><div class="fill c1" :style="{ width: `${mapScore(pScore)}%` }"></div></div>
             </div>
             <div class="radar-row">
               <span>硬核执行</span>
               <div class="track"><div class="fill c2" :style="{ width: `${mapScore(eScore)}%` }"></div></div>
             </div>
             <div class="radar-row">
               <span>反杀韧性</span>
               <div class="track"><div class="fill c3" :style="{ width: `${mapScore(rScore)}%` }"></div></div>
             </div>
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
            <div class="brand-slogan">扫码看看你的职场生态位</div>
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
        {{ isSaving ? '生成档案...' : '保存绝密报告' }}
      </button>
      <button class="action-btn retry-btn" @click="retryTest">重新厮杀</button>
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

const resultId = route.query.result || 'SACRIFICAL_LAMB'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const pScore = Number(route.query.Politics) || 0;
const eScore = Number(route.query.Execution) || 0;
const rScore = Number(route.query.Resilience) || 0;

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
      backgroundColor: '#111',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `OFFICE-SURVIVAL-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('档案生成失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/office-animal-ultimate')
}
</script>

<style scoped>
.office-result-container {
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
  box-shadow: 0 0 40px rgba(139, 0, 0, 0.4);
  background: #111;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.gradient-base {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(170deg, #2A0808 0%, #0A0A0A 60%, #1A1A1A 100%);
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.15"/%3E%3C/svg%3E');
  mix-blend-mode: color-dodge;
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
}

.badge {
  font-family: monospace;
  font-size: 0.6rem;
  color: #8B0000;
  letter-spacing: 1px;
  border-bottom: 1px solid #8B0000;
  padding-bottom: 4px;
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.totem-graphic {
  width: 100%;
  height: 160px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gear-svg {
  position: absolute;
  width: 100%;
  height: 100%;
  transform: scale(1.5);
}

.tagline-text {
  position: relative;
  font-size: 1.15rem;
  font-weight: 900;
  color: #FFF;
  text-align: center;
  padding: 0 1.5rem;
  line-height: 1.4;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
  letter-spacing: -0.5px;
}

.result-identity {
  margin: 1rem 0 2rem 0;
  text-align: center;
}

.identity-stamp {
  font-size: 1.8rem;
  font-weight: 900;
  color: #8B0000;
  letter-spacing: -1px;
}

.identity-prefix {
  font-size: 0.8rem;
  color: #888;
  margin-top: 5px;
  letter-spacing: 2px;
}

.data-bars-container {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255,255,255,0.1);
  padding: 1rem;
  margin-bottom: 1.5rem;
}

.radar-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.6rem;
}

.radar-row:last-child {
  margin-bottom: 0;
}

.radar-row span {
  width: 60px;
  font-size: 0.65rem;
  color: #AAA;
}

.track {
  flex: 1;
  height: 6px;
  background: #222;
  position: relative;
  overflow: hidden;
}

.fill {
  height: 100%;
}

.c1 { background: #8B0000; }
.c2 { background: #F8CDDA; }
.c3 { background: #555; }

.glass-card {
  margin-bottom: auto;
}

.desc-text {
  font-size: 0.75rem;
  color: #DDD;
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
  background: #8B0000;
  color: #FFF;
  padding: 0.2rem 0.5rem;
  font-weight: bold;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.brand-slogan {
  font-size: 0.7rem;
  color: #888;
}

.brand {
  font-size: 0.55rem;
  color: #555;
  font-family: monospace;
  margin-top: 2px;
}

.qr-placeholder {
  width: 40px;
  height: 40px;
  background: #FFF;
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-mock {
  font-size: 0.45rem;
  color: #000;
  font-weight: bold;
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
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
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
