<template>
  <div class="enneagram-intro-container">
    <div class="void-bg"></div>
    <div class="liquid-overlay"></div>
    <div class="noise-overlay"></div>
    
    <div class="content">
      <div class="badge">NEURO-TRACE [ENNEAGRAM-ARCHIVE-NO.X]</div>
      <h1 class="title">九型人格<br>深层潜意识解码</h1>
      <p class="desc">
        剖开坚硬的壳，看看里面那只发抖的野兽。<br><br>
        打破世俗对性格的表面描写，本测试直击灵魂痛点。通过 15 个触及你潜意识绝对底线、揭露极端恐惧与原始欲望的深度命题，剥离你的伪装，精确命中驱动你一生的<strong>「核心防御机制」</strong>。<br><br>我们不测你表现什么，我们测你<strong>【害怕】</strong>什么。
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>潜入深渊</span>
          <div class="ripple-effect"></div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/enneagram-ultimate/question')
}
</script>

<style scoped>
.enneagram-intro-container {
  min-height: 100vh;
  background: #0A0011;
  color: #EED2EE;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  font-family: "Georgia", serif;
}

.void-bg {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 150vw;
  height: 150vw;
  background: radial-gradient(circle, #2B003B 0%, #0A0011 60%);
  z-index: 0;
  pointer-events: none;
  animation: pulseVoid 8s ease-in-out infinite alternate;
}

@keyframes pulseVoid {
  0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.7; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

.liquid-overlay {
  position: absolute;
  top: -10%; left: -10%; width: 120%; height: 120%;
  background: linear-gradient(135deg, rgba(139, 0, 139, 0.4) 0%, transparent 100%);
  filter: blur(40px);
  z-index: 0;
  pointer-events: none;
  animation: drift 15s linear infinite alternate;
}

@keyframes drift {
  0% { transform: translate(0, 0); }
  100% { transform: translate(30px, 30px); }
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.12"/%3E%3C/svg%3E');
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 1;
}

.content {
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border: 1px solid rgba(238, 210, 238, 0.2);
  color: #cda8cd;
  font-size: 0.65rem;
  font-family: monospace;
  letter-spacing: 3px;
  margin-bottom: 3rem;
  backdrop-filter: blur(5px);
}

.title {
  font-size: 2.8rem;
  line-height: 1.2;
  font-weight: normal;
  margin-bottom: 2rem;
  color: #FFF;
  text-shadow: 0 0 30px rgba(139, 0, 139, 0.8);
  letter-spacing: 2px;
}

.desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #d8c0d8;
  margin-bottom: 4rem;
  font-family: -apple-system, sans-serif;
  text-align: justify;
}

.desc strong {
  color: #FFF;
  background: rgba(139, 0, 139, 0.3);
  padding: 0 4px;
}

.start-btn {
  background: transparent;
  border: 1px solid #8B008B;
  color: #EED2EE;
  padding: 1.2rem 3rem;
  font-size: 1.1rem;
  letter-spacing: 3px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.1, 0.9, 0.2, 1);
  border-radius: 30px;
}

.start-btn span {
  position: relative;
  z-index: 2;
}

.start-btn::before {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: #8B008B;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s cubic-bezier(0.1, 0.9, 0.2, 1);
  z-index: 1;
}

.start-btn:hover {
  color: #FFF;
  box-shadow: 0 0 20px rgba(139, 0, 139, 0.5);
}

.start-btn:hover::before {
  transform: scaleX(1);
  transform-origin: left;
}
</style>
