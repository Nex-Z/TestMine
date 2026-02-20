<template>
  <div class="triad-intro-container">
    <div class="abyss-bg"></div>
    <div class="shards-overlay"></div>
    <div class="noise-overlay"></div>
    
    <div class="content">
      <div class="badge">WARNING: DARK-TRIAD-CLASSIFIED // LETHAL-THREAT-LEVEL</div>
      <h1 class="title">暗黑三角人格<br>极其极夜测写</h1>
      <p class="desc">
        当所有的道德滤镜被剥离，你心底藏着怎样迷人又致命的恶之花？<br><br>
        摒弃阳光积极标签。通过 15 道极具道德争议、极度考验人性阴暗面的尖锐情境，无情解码你潜意识里关于<strong>「马基雅维利权谋」</strong>、<strong>「深渊极度自恋狂热」</strong>和<strong>「冰冷精神病态」</strong>的危险底色。<br><br>这是一场灵魂的极其走夜路。准备好了吗？
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>撕裂道德伪装</span>
          <div class="blade-flash"></div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/dark-triad-ultimate/question')
}
</script>

<style scoped>
.triad-intro-container {
  min-height: 100vh;
  background: #0f0c29;
  color: #DDD;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.abyss-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(180deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  z-index: 0;
  pointer-events: none;
}

.shards-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: 
    linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.03) 41%, transparent 42%),
    linear-gradient(-65deg, transparent 60%, rgba(255,255,255,0.02) 61%, transparent 62%),
    linear-gradient(25deg, transparent 20%, rgba(138,35,135,0.05) 22%, transparent 23%);
  z-index: 0;
  pointer-events: none;
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.15"/%3E%3C/svg%3E');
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
  border-bottom: 2px solid #8a2387;
  color: #e94057;
  font-size: 0.6rem;
  font-family: monospace;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 2.5rem;
  text-shadow: 0 0 10px rgba(233, 64, 87, 0.5);
}

.title {
  font-size: 2.6rem;
  line-height: 1.2;
  font-weight: 900;
  margin-bottom: 2rem;
  color: #FFF;
  letter-spacing: -1px;
  text-shadow: 2px 2px 0px #000;
}

.desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #BBB;
  margin-bottom: 4rem;
  text-align: justify;
}

.desc strong {
  color: #FFF;
  text-decoration: underline;
  text-decoration-color: #8a2387;
  text-underline-offset: 4px;
}

.start-btn {
  background: rgba(255,255,255,0.05);
  border: 1px solid #555;
  color: #FFF;
  padding: 1.2rem 3rem;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 2px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  clip-path: polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px);
}

.start-btn span {
  position: relative;
  z-index: 2;
}

.blade-flash {
  position: absolute;
  top: 0; left: -100%; width: 50%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
  transform: skewX(-20deg);
  z-index: 1;
  transition: none;
}

.start-btn:hover {
  background: #8a2387;
  border-color: #e94057;
  box-shadow: 0 0 30px rgba(138,35,135,0.6);
}

.start-btn:hover .blade-flash {
  animation: slash 0.4s ease-out forwards;
}

@keyframes slash {
  0% { left: -100%; }
  100% { left: 200%; }
}
</style>
