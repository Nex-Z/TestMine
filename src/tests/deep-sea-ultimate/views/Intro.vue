<template>
  <div class="deepsea-intro-container">
    <div class="water-bg"></div>
    <div class="content">
      <div class="badge">DEEP-SEA PREDATOR TEST</div>
      <h1 class="title">深渊物种<br>心理侧写</h1>
      <p class="desc">
        潜入意识的马里亚纳海沟，直面你最原始的掠夺性与孤独感。<br><br>
        基于进化心理学与黑暗人格模型，本测评将强行剥离你的社会化伪装，逼问你在绝对绝境中的残忍与真实。<br>
        <strong>警告：极度致郁，谢绝心理承受力弱者。</strong>
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>切断脐带，开始下潜</span>
          <svg viewBox="0 0 24 24" class="icon"><path d="M12 5v14m-7-7 7 7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/deep-sea-ultimate/question')
}
</script>

<style scoped>
.deepsea-intro-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #1A2F4C 0%, #050B14 100%);
  color: #E0E8F5;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.water-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: radial-gradient(circle at 50% -20%, rgba(0, 209, 255, 0.15) 0%, transparent 80%);
  pointer-events: none;
  z-index: 0;
  animation: float 6s ease-in-out infinite alternate;
}

@keyframes float {
  0% { transform: translateY(0); }
  100% { transform: translateY(20px); }
}

.content {
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.badge {
  display: inline-block;
  padding: 0.4rem 1rem;
  border: 1px solid rgba(0, 209, 255, 0.4);
  border-radius: 20px;
  color: #00D1FF;
  font-size: 0.75rem;
  letter-spacing: 3px;
  margin-bottom: 2rem;
  background: rgba(0, 209, 255, 0.05);
}

.title {
  font-size: 2.8rem;
  line-height: 1.2;
  font-weight: 800;
  margin-bottom: 1.5rem;
  color: #fff;
  text-shadow: 0 4px 20px rgba(0,0,0,0.8);
}

.desc {
  font-size: 1rem;
  line-height: 1.8;
  color: rgba(224, 232, 245, 0.8);
  margin-bottom: 3rem;
  text-align: left;
  background: rgba(0,0,0,0.3);
  padding: 1.5rem;
  border-left: 2px solid #00D1FF;
}

.desc strong {
  color: #FF2A55;
  display: block;
  margin-top: 1rem;
}

.start-btn {
  background: #00D1FF;
  border: none;
  color: #050B14;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 0 20px rgba(0, 209, 255, 0.3);
}

.start-btn:hover {
  background: #00E5FF;
  box-shadow: 0 0 30px rgba(0, 209, 255, 0.5);
  transform: translateY(4px); /* Emulate sinking */
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
