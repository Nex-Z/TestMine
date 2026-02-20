<template>
  <div class="imposter-intro-container">
    <div class="abyss-bg"></div>
    <div class="scanline-overlay"></div>
    <div class="glitch-overlay"></div>
    
    <div class="content">
      <div class="badge">SYSTEM ALERT: ANOMALY DETECTED</div>
      <h1 class="title glitch-text" data-text="极致冒充者综合征穿透">极致冒充者综合征穿透</h1>
      <p class="desc">
        停下虚伪的谦虚，直视你内心因“我不配”而产生的巨大黑洞。<br><br>
        剖析那些困扰高成就者及内耗人群的深层恐惧。你是否总觉得自己的成功只是极其偶然的运气，恐惧下一秒就会被所有人残忍地揭穿是个“彻头彻尾的骗子”？<br><br>本测试用 15 个尖锐的内心独白重现，精准测量你的<strong>「自我能力否定」</strong>与<strong>「过劳防卫」</strong>指数。
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span class="btn-text">卸下伪装面具</span>
          <div class="btn-glitch-layer"></div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/imposter-syndrome-ultimate/question')
}
</script>

<style scoped>
.imposter-intro-container {
  min-height: 100vh;
  background: #000800;
  color: #00ff41;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  font-family: 'Courier New', Courier, monospace;
}

.abyss-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 10%, #001a00 0%, #000800 80%);
  z-index: 0;
  pointer-events: none;
}

.scanline-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
  background-size: 100% 4px, 3px 100%;
  z-index: 1;
  pointer-events: none;
}

.glitch-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 255, 65, 0.02);
  z-index: 2;
  pointer-events: none;
  animation: static-flicker 4s infinite;
}

@keyframes static-flicker {
  0% { opacity: 0.02; }
  5% { opacity: 0.05; }
  10% { opacity: 0.02; }
  15% { opacity: 0.08; }
  20% { opacity: 0.02; }
  50% { opacity: 0.02; }
  55% { opacity: 0.1; }
  60% { opacity: 0.02; }
  100% { opacity: 0.02; }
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
  border-bottom: 1px solid #00ff41;
  color: #00cc33;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 2.5rem;
  text-shadow: 0 0 5px rgba(0, 255, 65, 0.5);
}

.title {
  font-size: 2.4rem;
  line-height: 1.2;
  font-weight: 900;
  margin-bottom: 2rem;
  color: #00ff41;
  letter-spacing: -1px;
  position: relative;
  text-shadow: 0 0 8px rgba(0, 255, 65, 0.6);
}

.glitch-text::before,
.glitch-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000800;
}

.glitch-text::before {
  left: 2px;
  text-shadow: -1px 0 red;
  clip: rect(44px, 450px, 56px, 0);
  animation: glitch-anim 5s infinite linear alternate-reverse;
}

.glitch-text::after {
  left: -2px;
  text-shadow: -1px 0 blue;
  clip: rect(44px, 450px, 56px, 0);
  animation: glitch-anim2 5s infinite linear alternate-reverse;
}

@keyframes glitch-anim {
  0% { clip: rect(10px, 9999px, 86px, 0); }
  5% { clip: rect(61px, 9999px, 8px, 0); }
  10% { clip: rect(54px, 9999px, 32px, 0); }
  15% { clip: rect(12px, 9999px, 64px, 0); }
  20% { clip: rect(82px, 9999px, 38px, 0); }
  25% { clip: rect(31px, 9999px, 6px, 0); }
  30% { clip: rect(15px, 9999px, 49px, 0); }
  100% { clip: rect(15px, 9999px, 49px, 0); }
}

@keyframes glitch-anim2 {
  0% { clip: rect(65px, 9999px, 100px, 0); }
  5% { clip: rect(52px, 9999px, 74px, 0); }
  10% { clip: rect(79px, 9999px, 85px, 0); }
  15% { clip: rect(35px, 9999px, 2px, 0); }
  20% { clip: rect(2px, 9999px, 49px, 0); }
  25% { clip: rect(84px, 9999px, 63px, 0); }
  30% { clip: rect(16px, 9999px, 20px, 0); }
  100% { clip: rect(16px, 9999px, 20px, 0); }
}

.desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #00aa22;
  margin-bottom: 4rem;
  text-align: justify;
}

.desc strong {
  color: #00ff41;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.start-btn {
  background: transparent;
  border: 1px solid #00ff41;
  color: #00ff41;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: bold;
  letter-spacing: 2px;
  cursor: pointer;
  width: 100%;
  max-width: 300px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 10px rgba(0, 255, 65, 0.2);
  transition: all 0.3s ease;
}

.start-btn:hover {
  background: rgba(0, 255, 65, 0.1);
  box-shadow: 0 0 20px rgba(0, 255, 65, 0.4);
}

.btn-text {
  position: relative;
  z-index: 2;
}
</style>
