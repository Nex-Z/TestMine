<template>
  <div class="love-result-container">
    
    <div class="poster-wrapper" ref="posterRef">
      <div class="poster-bg">
        <div class="sunset-gradient"></div>
        <div class="heartbeat-pulse-bg"></div>
      </div>
      
      <div class="poster-content" v-if="resultData">
        <div class="header">
          <span class="badge">TESTMINE RADAR: LOVE FREQUENCY</span>
        </div>
        
        <div class="identity-area">
          <div class="radar-graphic">
            <svg viewBox="0 0 100 100" class="heart-svg">
              <path d="M50 85 C50 85 20 60 20 35 A 15 15 0 0 1 50 25 A 15 15 0 0 1 80 35 C80 60 50 85 50 85 Z" fill="none" stroke="#ff758c" stroke-width="2"/>
              <!-- Radar sweep effect simulated via concentric circles -->
              <circle cx="50" cy="45" r="10" fill="none" stroke="#ff9a9e" stroke-width="0.5" opacity="0.8"/>
              <circle cx="50" cy="45" r="25" fill="none" stroke="#ff9a9e" stroke-width="0.5" opacity="0.4"/>
              <circle cx="50" cy="45" r="40" fill="none" stroke="#ff9a9e" stroke-width="0.5" opacity="0.2"/>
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
            <span class="label">肯定言语</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(wScore)}%`, background: '#ff758c' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">专注陪伴</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(qScore)}%`, background: '#ff9a9e' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">实体礼物</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(rScore)}%`, background: '#fecfef' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">服务行动</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(aScore)}%`, background: '#fca3b7' }"></div></div>
          </div>
          <div class="bar-row">
            <span class="label">肢体接触</span>
            <div class="track"><div class="fill" :style="{ width: `${mapScore(pScore)}%`, background: '#e98eb3' }"></div></div>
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
        {{ isSaving ? '保存中...' : '提取频率图' }}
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

const resultId = route.query.result || 'PhysicalTouch'
const resultData = computed(() => testData.resultTypes.find(t => t.id === resultId) || testData.resultTypes[0])

const wScore = Number(route.query.WordsOfAffirmation) || 0;
const qScore = Number(route.query.QualityTime) || 0;
const rScore = Number(route.query.ReceivingGifts) || 0;
const aScore = Number(route.query.ActsOfService) || 0;
const pScore = Number(route.query.PhysicalTouch) || 0;

// Base max possible is relatively small, scale purely for visual spread
const mapScore = (val) => {
  let percent = ((val + 9) / 24) * 100; // rough offset since there are negatives
  return Math.max(5, Math.min(95, percent));
}

const savePoster = async () => {
  if (!posterRef.value || isSaving.value) return
  isSaving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffeacc',
      logging: false
    })
    const imageInfo = canvas.toDataURL("image/jpeg", 0.9)
    const a = document.createElement("a")
    a.href = imageInfo
    a.download = `LOVE-LANGUAGE-${resultData.value.id}.jpg`
    a.click()
  } catch (error) {
    console.error('Error saving poster:', error)
    alert('保存失败')
  } finally {
    isSaving.value = false
  }
}

const retryTest = () => {
  router.push('/test/love-languages-ultimate')
}
</script>

<style scoped>
.love-result-container {
  min-height: 100vh;
  background: #fdf2f4;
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
  box-shadow: 0 15px 35px rgba(209, 81, 110, 0.2);
  background: #ffeacc;
  border-radius: 4px;
}

.poster-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
}

.sunset-gradient {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, #ffeacc 0%, #ff9a9e 60%, #fecfef 100%);
}

.heartbeat-pulse-bg {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 150%; height: 150%;
  background: radial-gradient(circle, rgba(255,117,140,0.15) 0%, transparent 60%);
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
  color: #ff758c;
  letter-spacing: 1px;
  border: 1px solid rgba(255, 117, 140, 0.3);
  padding: 0.2rem 0.5rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.2);
}

.identity-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.radar-graphic {
  width: 100%;
  height: 160px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.heart-svg {
  width: 90px;
  height: 90px;
  opacity: 0.8;
  margin-bottom: 1rem;
}

.tagline-text {
  position: relative;
  font-size: 0.9rem;
  color: #d1516e;
  text-align: center;
  padding: 0 1.5rem;
  line-height: 1.4;
  font-weight: 500;
}

.result-identity {
  margin: 0.5rem 0 1.5rem 0;
  text-align: center;
}

.identity-stamp {
  font-size: 1.5rem;
  font-weight: bold;
  color: #c73859;
  letter-spacing: 1px;
}

.identity-prefix {
  font-size: 0.8rem;
  color: #ff758c;
  margin-top: 5px;
  letter-spacing: 2px;
}

.data-bars-container {
  margin-bottom: 1rem;
  background: rgba(255, 255, 255, 0.3);
  padding: 1rem;
  border-radius: 12px;
  box-shadow: inset 0 2px 10px rgba(0,0,0,0.02);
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
  color: #8c5b65;
  font-weight: 600;
}

.track {
  flex: 1;
  height: 6px;
  background: rgba(209, 81, 110, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.fill {
  height: 100%;
  border-radius: 3px;
}

.glass-card {
  margin-bottom: auto;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.desc-text {
  font-size: 0.75rem;
  color: #6a4a50;
  line-height: 1.6;
  white-space: pre-wrap;
  text-align: justify;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.8rem;
}

.tag {
  font-size: 0.6rem;
  color: #ff758c;
  background: rgba(255,255,255,0.7);
  border-radius: 10px;
  padding: 0.2rem 0.6rem;
  font-weight: bold;
}

.poster-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1rem;
}

.brand {
  font-size: 0.5rem;
  color: #a47681;
  font-family: monospace;
}

.qr-placeholder {
  width: 40px;
  height: 40px;
  border: 1px solid rgba(209, 81, 110, 0.3);
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255,255,255,0.4);
}

.qr-mock {
  font-size: 0.4rem;
  color: #ff758c;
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
  padding: 0.9rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  border-radius: 30px;
}

.save-btn {
  background: #ff758c;
  color: #FFF;
  box-shadow: 0 5px 15px rgba(255, 117, 140, 0.3);
}

.save-btn:hover:not(:disabled) {
  background: #ff5e78;
  transform: translateY(-2px);
}

.retry-btn {
  background: transparent;
  color: #ff758c;
  border: 1px solid rgba(255, 117, 140, 0.5);
}

.retry-btn:hover {
  background: rgba(255, 117, 140, 0.1);
}
</style>
