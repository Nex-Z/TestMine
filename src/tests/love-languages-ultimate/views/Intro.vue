<template>
  <div class="love-intro-container">
    <div class="warm-bg"></div>
    <div class="heartbeat-pulse"></div>
    <div class="glow-overlay"></div>
    
    <div class="content">
      <div class="badge">TESTMINE CORE ENGINE: RELATIONAL RADAR</div>
      <h1 class="title">五大爱语<br>硬核解析</h1>
      <p class="desc">
        我们明明相爱，为什么却像在两个平行宇宙里对牛弹琴？<br><br>
        扔掉那些温吞水的恋爱心灵鸡汤。本测试通过 15 个直击灵魂的亲密关系修罗场，硬核解码你和伴侣之间最底层的<strong>「爱的接收与输出频率」</strong>。<br><br>精准剖析你究竟是在用感动自己的方式折磨对方，还是真正能接收到爱的信号。
      </p>
      
      <div class="footer-action">
        <button class="start-btn" @click="startTest">
          <span>校准雷达频率</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const startTest = () => {
  router.push('/test/love-languages-ultimate/question')
}
</script>

<style scoped>
.love-intro-container {
  min-height: 100vh;
  background: #ffeacc;
  color: #5a3d42;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.warm-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 100%, #ff9a9e 0%, #fecfef 50%, #ffeacc 100%);
  z-index: 0;
  pointer-events: none;
  opacity: 0.8;
}

.heartbeat-pulse {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 150vw; height: 150vw;
  background: radial-gradient(circle, rgba(255,154,158,0.1) 0%, transparent 60%);
  animation: pulse 2.5s infinite ease-in-out;
  pointer-events: none;
  z-index: 1;
}

@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
  15% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.8; }
  30% { transform: translate(-50%, -50%) scale(0.98); opacity: 0.6; }
  45% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
  100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
}

.glow-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(180deg, transparent 0%, rgba(255,154,158,0.2) 100%);
  z-index: 2;
  pointer-events: none;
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
  border-bottom: 2px solid #ff9a9e;
  color: #ff758c;
  font-size: 0.65rem;
  font-family: monospace;
  font-weight: bold;
  letter-spacing: 1px;
  margin-bottom: 2.5rem;
}

.title {
  font-size: 2.6rem;
  line-height: 1.2;
  font-weight: 900;
  margin-bottom: 2rem;
  color: #3b282c;
  letter-spacing: -1px;
}

.desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #6a4a50;
  margin-bottom: 4rem;
  text-align: justify;
}

.desc strong {
  color: #d1516e;
  font-weight: bold;
}

.start-btn {
  background: #ff758c;
  border: none;
  color: #FFF;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 30px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  max-width: 300px;
  box-shadow: 0 10px 20px rgba(255, 117, 140, 0.3);
}

.start-btn:hover {
  background: #ff5e78;
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(255, 117, 140, 0.4);
}
</style>
