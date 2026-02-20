<template>
  <div class="family-intro-container">
    <div class="heartbeat-glow"></div>
    <div class="noise-overlay"></div>
    
    <div class="content">
      <div class="badge">TRAUMA-TRACE-003</div>
      <h1 class="title">原生家庭<br>羁绊图谱</h1>
      <p class="desc">
        潜意识的刺青：童年如何一笔一划雕刻了今天的你？<br><br>
        父母的教养方式不仅仅是回忆，它是你在亲密关系里怀疑一切的源头，是你职场中不敢发声的镣铐。<br>
        <strong>警告：本测评包含关于情感冷暴力、抛弃恐惧的深度情境，可能引起严重不适与共鸣。</strong>
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>揭开童年伤疤</span>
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
  router.push('/test/family-tie-ultimate/question')
}
</script>

<style scoped>
.family-intro-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #EFEFEF 0%, #D1D1D1 100%);
  color: #333333;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  font-family: "Georgia", "Times New Roman", serif; /* Use serif for a more psychological/archival feel */
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.08"/%3E%3C/svg%3E');
  pointer-events: none;
  z-index: 1;
}

.heartbeat-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60vh;
  height: 60vh;
  background: radial-gradient(circle, rgba(139, 0, 0, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  z-index: 0;
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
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
  padding: 0.4rem 1rem;
  border: 1px solid rgba(80, 80, 80, 0.4);
  border-radius: 2px;
  color: #555;
  font-size: 0.75rem;
  font-family: monospace;
  letter-spacing: 3px;
  margin-bottom: 2rem;
  background: rgba(255, 255, 255, 0.3);
}

.title {
  font-size: 2.8rem;
  line-height: 1.3;
  font-weight: 800;
  margin-bottom: 1.5rem;
  color: #111;
  text-shadow: 0 2px 10px rgba(255,255,255,0.5);
}

.desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #444;
  margin-bottom: 3rem;
  text-align: left;
  background: rgba(255, 255, 255, 0.4);
  padding: 1.5rem;
  border-left: 3px solid #8B0000;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.desc strong {
  color: #8B0000;
  display: block;
  margin-top: 1rem;
}

.start-btn {
  background: #222;
  border: 1px solid #111;
  color: #fff;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  letter-spacing: 1px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.4s ease;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  position: relative;
  overflow: hidden;
}

.start-btn::before {
  content: '';
  position: absolute;
  top: 0; left: -100%; width: 50%; height: 100%;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
  transform: skewX(-20deg);
  transition: all 0.6s ease;
}

.start-btn:hover::before {
  left: 150%;
}

.start-btn:hover {
  background: #8B0000;
  border-color: #8B0000;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(139, 0, 0, 0.2);
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
