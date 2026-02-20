<template>
  <div class="sens-intro-container">
    <div class="deep-sea-bg"></div>
    <div class="ripple-overlay" ref="rippleLayer"></div>
    <div class="bio-particles"></div>
    
    <div class="content">
      <div class="badge">TESTMINE RADAR: SENSORY RESONANCE</div>
      <h1 class="title">高敏感人群<br>终极测写</h1>
      <p class="desc">
        世界对你而言，是否总是开着最高清而且无法静音的感官放大器？<br><br>
        打破“只是想太多”或“玻璃心”的刻板偏见。本测试专为拥有极其精细神经系统的高敏人群（HSP）量身定做。<br><br>通过 15 个生活化的尖锐场景，深刻解析你的<strong>「感官超载阈值」</strong>、<strong>「深度共情共振」</strong>以及<strong>「过度加工内耗」</strong>指数。
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>校准感官频段</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const rippleLayer = ref(null)
let intervalId = null

const startTest = () => {
  router.push('/test/high-sensitivity-ultimate/question')
}

// Create slow, subtle ambient ripples
const createRipple = () => {
  if (!rippleLayer.value) return
  const ripple = document.createElement('div')
  ripple.className = 'ambient-ripple'
  
  const x = Math.random() * 100
  const y = Math.random() * 100
  const size = 200 + Math.random() * 400
  
  ripple.style.left = `${x}%`
  ripple.style.top = `${y}%`
  ripple.style.width = `${size}px`
  ripple.style.height = `${size}px`
  
  rippleLayer.value.appendChild(ripple)
  
  setTimeout(() => {
    if (rippleLayer.value && rippleLayer.value.contains(ripple)) {
      rippleLayer.value.removeChild(ripple)
    }
  }, 8000)
}

onMounted(() => {
  createRipple()
  intervalId = setInterval(createRipple, 3000)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<style scoped>
.sens-intro-container {
  min-height: 100vh;
  background: #001f3f;
  color: #e0faff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  letter-spacing: 0.5px;
}

.deep-sea-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 30% 70%, #004d4d 0%, #001f3f 70%, #000a14 100%);
  z-index: 0;
  pointer-events: none;
}

.ripple-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.bio-particles {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: radial-gradient(#00ffff 1px, transparent 1px);
  background-size: 50px 50px;
  background-position: 0 0;
  opacity: 0.1;
  z-index: 2;
  animation: float-particles 20s linear infinite;
  pointer-events: none;
}

@keyframes float-particles {
  0% { transform: translateY(0) scale(1); opacity: 0.05; }
  50% { transform: translateY(-30px) scale(1.1); opacity: 0.15; }
  100% { transform: translateY(0) scale(1); opacity: 0.05; }
}

:deep(.ambient-ripple) {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,255,255,0.03) 0%, rgba(0,255,255,0.08) 40%, transparent 70%);
  transform: translate(-50%, -50%) scale(0);
  animation: ripple-anim 8s cubic-bezier(0.1, 0, 0.3, 1) forwards;
  pointer-events: none;
}

@keyframes ripple-anim {
  0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
}

.content {
  position: relative;
  z-index: 3;
  max-width: 600px;
  margin: 0 auto;
}

.badge {
  display: inline-block;
  padding: 0.3rem 0;
  border-bottom: 1px solid rgba(0, 255, 255, 0.4);
  color: #00ffff;
  font-size: 0.65rem;
  font-family: monospace;
  font-weight: 300;
  letter-spacing: 2px;
  margin-bottom: 2.5rem;
  text-shadow: 0 0 8px rgba(0, 255, 255, 0.3);
}

.title {
  font-size: 2.5rem;
  line-height: 1.25;
  font-weight: 300;
  margin-bottom: 2rem;
  color: #ffffff;
  letter-spacing: 1px;
}

.desc {
  font-size: 1rem;
  line-height: 2;
  color: #a0d8d8;
  margin-bottom: 4rem;
  font-weight: 300;
  text-align: justify;
}

.desc strong {
  color: #00ffff;
  font-weight: 400;
  text-shadow: 0 0 5px rgba(0, 255, 255, 0.3);
}

.start-btn {
  background: rgba(0, 255, 255, 0.05);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: #00ffff;
  padding: 1.2rem 2.5rem;
  font-size: 1rem;
  font-weight: 400;
  border-radius: 4px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.4s ease;
  width: 100%;
  max-width: 300px;
  backdrop-filter: blur(5px);
}

.start-btn:hover {
  background: rgba(0, 255, 255, 0.15);
  border-color: #00ffff;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.2), inset 0 0 10px rgba(0, 255, 255, 0.1);
}
</style>
