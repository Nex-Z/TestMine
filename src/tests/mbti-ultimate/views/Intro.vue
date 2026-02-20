<template>
  <div class="mbti-intro-container">
    <div class="glow-bg"></div>
    <div class="content">
      <div class="badge">MBTI ULTIMATE PROFILING</div>
      <h1 class="title">荣格八维性格<br>深度映射</h1>
      <p class="desc">
        不只是四个字母，这是你潜意识运转的精确图谱。<br>
        打破粗浅的刻板印象，基于卡尔·荣格的深层认知功能理论，通过 15 道极具痛点和撕裂感的压测情境题，为你精准切片。<br><br>
        <strong>警告：极度锋利，可能引发强烈不适与直面灵魂的阵痛。</strong>
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>解片潜意识</span>
          <svg viewBox="0 0 24 24" class="icon"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/mbti-ultimate/question')
}
</script>

<style scoped>
.mbti-intro-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #1A1A2E 0%, #0F1322 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.glow-bg {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 150vw;
  height: 150vw;
  background: radial-gradient(circle, rgba(0, 240, 255, 0.08) 0%, rgba(26, 26, 46, 0) 60%);
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 0;
  animation: pulseGlow 8s ease-in-out infinite alternate;
}

@keyframes pulseGlow {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

.content {
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto;
}

.badge {
  display: inline-block;
  padding: 0.4rem 1rem;
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 4px;
  color: #00F0FF;
  font-size: 0.75rem;
  letter-spacing: 2px;
  margin-bottom: 2rem;
  background: rgba(0, 240, 255, 0.05);
  backdrop-filter: blur(4px);
}

.title {
  font-size: 2.5rem;
  line-height: 1.2;
  font-weight: 800;
  margin-bottom: 1.5rem;
  background: linear-gradient(to right, #fff, #A5C9FF);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 20px rgba(0, 240, 255, 0.2);
}

.desc {
  font-size: 1rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 3rem;
}

.desc strong {
  color: #FF2A55;
  font-weight: 600;
}

.start-btn {
  background: transparent;
  border: 1px solid rgba(0, 240, 255, 0.5);
  color: #00F0FF;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.1);
}

.start-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.2), transparent);
  transition: all 0.5s ease;
}

.start-btn:hover {
  background: rgba(0, 240, 255, 0.1);
  box-shadow: 0 0 30px rgba(0, 240, 255, 0.3);
  transform: translateY(-2px);
}

.start-btn:hover::before {
  left: 100%;
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
