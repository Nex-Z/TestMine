<template>
  <div class="burnout-intro-container">
    <div class="dust-bg"></div>
    <div class="flicker-overlay"></div>
    <div class="noise-overlay"></div>
    
    <div class="content">
      <div class="badge">SYSTEM WARNING: BATTERY DEPLETED</div>
      <h1 class="title">深度职业倦怠<br>濒死度透析</h1>
      <p class="desc">
        当心跳只为了打卡而跳动，你的灵魂还剩下几克？<br><br>
        打破肤浅的“工作压力问卷”。通过 15 个极其致命的职场失控瞬间，无情剖析你当前的<strong>「情绪耗竭」</strong>、<strong>「去人性化」</strong>和<strong>「超低成就感」</strong>。<br><br>测一测你究竟是只需睡一觉的累，还是内心早已成为一滩灰烬。
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>开始系统低耗电检测</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/burnout-ultimate/question')
}
</script>

<style scoped>
.burnout-intro-container {
  min-height: 100vh;
  background: #1c1e22;
  color: #a0a0a0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.dust-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 50%, #2c2e33 0%, #1c1e22 80%);
  z-index: 0;
  pointer-events: none;
}

.flicker-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.1);
  z-index: 0;
  pointer-events: none;
  animation: flicker 7s infinite alternate;
}

@keyframes flicker {
  0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100% { opacity: 0.1; }
  20%, 21.999%, 63%, 63.999%, 65%, 69.999% { opacity: 0.8; }
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.1"/%3E%3C/svg%3E');
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 1;
}

.content {
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin: 0 auto;
}

.badge {
  display: inline-block;
  padding: 0.3rem 0;
  border-bottom: 2px solid #555;
  color: #7a7a7a;
  font-size: 0.65rem;
  font-family: monospace;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 2.5rem;
}

.title {
  font-size: 2.4rem;
  line-height: 1.3;
  font-weight: 900;
  margin-bottom: 2rem;
  color: #E0E0E0;
  letter-spacing: -1px;
}

.desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #888;
  margin-bottom: 4rem;
  text-align: justify;
}

.desc strong {
  color: #CCC;
  text-decoration: underline;
  text-decoration-color: #555;
  text-underline-offset: 4px;
}

.start-btn {
  background: transparent;
  border: 1px solid #444;
  color: #AAA;
  padding: 1rem 2.5rem;
  font-size: 1rem;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  max-width: 300px;
}

.start-btn:hover {
  background: #333;
  color: #FFF;
  border-color: #666;
}
</style>
