<template>
  <div class="office-intro-container">
    <div class="slash-bg-1"></div>
    <div class="slash-bg-2"></div>
    <div class="noise-overlay"></div>
    
    <div class="content">
      <div class="badge">OFFICE-SURVIVAL-RANKING / LEVEL 9 CLASSIFIED</div>
      <h1 class="title">生死局职场<br>生态位探测</h1>
      <p class="desc">
        在连呼吸都要算计的斗兽场，你是刀俎还是鱼肉？<br><br>
        扔掉无伤大雅的性格分类！真实的写字楼是一座没有硝烟的黑暗丛林。经过这15道无处可逃的死亡拷问，精准榨出你的<strong>「向上管理天赋」</strong>、<strong>「背锅护甲」</strong>和<strong>「硬核变现力」</strong>。
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>拉响警报，入场厮杀</span>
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
  router.push('/test/office-animal-ultimate/question')
}
</script>

<style scoped>
.office-intro-container {
  min-height: 100vh;
  background: #111;
  color: #FFF;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.slash-bg-1 {
  position: absolute;
  top: -20%;
  right: -10%;
  width: 150%;
  height: 50%;
  background: linear-gradient(135deg, rgba(29, 43, 100, 0.8) 0%, rgba(248, 205, 218, 0.1) 100%);
  transform: rotate(-15deg);
  z-index: 0;
  pointer-events: none;
}

.slash-bg-2 {
  position: absolute;
  bottom: -30%;
  left: -20%;
  width: 150%;
  height: 40%;
  background: linear-gradient(135deg, rgba(139, 0, 0, 0.6) 0%, transparent 100%);
  transform: rotate(20deg);
  z-index: 0;
  pointer-events: none;
}

.noise-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.08"/%3E%3C/svg%3E');
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 1;
}

.content {
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin: 0 auto;
  text-align: left;
}

.badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-left: 3px solid #F8CDDA;
  color: #CCC;
  font-size: 0.7rem;
  font-family: monospace;
  letter-spacing: 2px;
  margin-bottom: 2rem;
  background: rgba(255, 255, 255, 0.05);
}

.title {
  font-size: 3rem;
  line-height: 1.1;
  font-weight: 900;
  margin-bottom: 1.5rem;
  color: #FFF;
  text-shadow: 2px 2px 0px #8B0000;
  letter-spacing: -1px;
}

.desc {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #DDD;
  margin-bottom: 3rem;
  background: rgba(0, 0, 0, 0.6);
  padding: 1.5rem;
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.desc strong {
  color: #F8CDDA;
}

.start-btn {
  background: #8B0000;
  border: none;
  color: #fff;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 1px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.2s ease;
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
}

.start-btn:hover {
  background: #A00000;
  transform: scale(1.02) translateX(5px);
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
