<template>
  <div class="result-container" ref="captureArea">
    <div class="header-actions" data-html2canvas-ignore="true">
      <div class="nav-btn" @click="goHome">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      </div>
    </div>

    <div class="result-card" v-if="resultInfo" :style="{ '--theme-color': resultInfo.color }">
      <div class="result-header">
        <p class="pre-title">你的心理年龄大约是</p>
        <h1 class="age-text">{{ resultInfo.age }}</h1>
        <div class="divider-line"></div>
      </div>
      
      <div class="result-body">
        <h2 class="result-title">{{ resultInfo.title }}</h2>
        <p class="result-desc">{{ resultInfo.desc }}</p>
      </div>
      
      <div class="result-footer">
        <div class="logo-text">TestMine 测评</div>
        <div class="qr-placeholder">
          <!-- 实际项目中可以是二维码 -->
          <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else class="loading-state">
      <div class="spinner"></div>
      <p>正在生成你的测算结果...</p>
    </div>

    <div class="actions-wrapper" data-html2canvas-ignore="true">
      <button class="btn-save" @click="saveAsImage" :disabled="isSaving">
        <span v-if="!isSaving">保存结果到相册</span>
        <span v-else>正在生成图片...</span>
      </button>
      <button class="btn-retake" @click="retake">重新测试</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import html2canvas from 'html2canvas';
import { testData } from '../data.js';

const router = useRouter();
const captureArea = ref(null);
const resultInfo = ref(null);
const isSaving = ref(false);

onMounted(() => {
  // 模拟稍微延迟以显现加载动画获取真实感
  setTimeout(() => {
    const savedAnswers = localStorage.getItem('mental-age-ultimate-answers');
    if (!savedAnswers) {
      router.replace('/test/mental-age');
      return;
    }

    try {
      const answersDict = JSON.parse(savedAnswers);
      const dimensionScores = {};
      
      // Calculate sum for each dimension
      for (const scores of Object.values(answersDict)) {
        for (const [dim, val] of Object.entries(scores)) {
          dimensionScores[dim] = (dimensionScores[dim] || 0) + val;
        }
      }
      
      const resultId = testData.calculateResult(dimensionScores);
      const resultType = testData.resultTypes.find(t => t.id === resultId);
      
      if (resultType) {
        resultInfo.value = {
           age: resultType.title.match(/\(([^)]+)\)/)[1] || '未知', // Extract age from title
           title: resultType.title.split(' (')[0], // Extract main title
           desc: resultType.description,
           tagline: resultType.tagline,
           tags: resultType.tags,
           color: testData.ui.primaryColor
        };
      } else {
        router.replace('/test/mental-age');
      }
    } catch (e) {
      console.error(e);
      router.replace('/test/mental-age');
    }
  }, 800);
});

const goHome = () => {
  router.push('/');
};

const retake = () => {
  router.push('/test/mental-age');
};

const saveAsImage = async () => {
  if (!captureArea.value || isSaving.value) return;
  
  isSaving.value = true;
  try {
    const canvas = await html2canvas(captureArea.value, {
      scale: 2, // 提高清晰度
      useCORS: true,
      backgroundColor: '#f7f9fc',
      windowWidth: captureArea.value.scrollWidth,
      windowHeight: captureArea.value.scrollHeight
    });
    
    // Convert to image and download
    const imageURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `我的心理年龄测评结果.png`;
    link.href = imageURL;
    link.click();
  } catch (error) {
    console.error('Failed to save image', error);
    alert('保存图片失败，请重试');
  } finally {
    isSaving.value = false;
  }
};
</script>

<style scoped>
.result-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 24px;
  background-color: var(--bg-color);
  position: relative;
}

.header-actions {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 20px;
}

.nav-btn {
  cursor: pointer;
  color: var(--text-main);
  background: white;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-fast);
}

.nav-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.result-card {
  background: white;
  border-radius: 24px;
  padding: 40px 30px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  margin-bottom: 30px;
}

/* 顶部装饰条 */
.result-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 8px;
  background: var(--theme-color);
}

.result-header {
  text-align: center;
  margin-bottom: 30px;
}

.pre-title {
  font-size: 1.1rem;
  color: var(--text-muted);
  font-weight: 500;
  margin-bottom: 10px;
}

.age-text {
  font-size: 4rem;
  font-weight: 900;
  color: var(--theme-color);
  line-height: 1;
  letter-spacing: -2px;
  margin-bottom: 30px;
}

.divider-line {
  height: 1px;
  width: 60px;
  background-color: rgba(0,0,0,0.1);
  margin: 0 auto;
}

.result-body {
  text-align: center;
  margin-bottom: 40px;
}

.result-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 16px;
}

.result-desc {
  font-size: 1.05rem;
  color: var(--text-muted);
  line-height: 1.7;
  text-align: justify;
}

.result-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 20px;
  border-top: 1px dashed rgba(0,0,0,0.1);
}

.logo-text {
  font-weight: 800;
  font-style: italic;
  color: var(--text-muted);
  opacity: 0.5;
  font-size: 1.1rem;
}

.qr-placeholder {
  color: var(--text-muted);
  opacity: 0.3;
}

.actions-wrapper {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.btn-save {
  width: 100%;
  padding: 18px;
  border-radius: var(--radius-lg);
  background-color: var(--primary-color);
  color: white;
  font-size: 1.15rem;
  font-weight: 700;
  box-shadow: 0 10px 20px rgba(44, 62, 80, 0.2);
  transition: all var(--transition-normal);
}

.btn-save:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(44, 62, 80, 0.3);
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-retake {
  width: 100%;
  padding: 18px;
  border-radius: var(--radius-lg);
  background-color: white;
  color: var(--text-main);
  font-size: 1.15rem;
  font-weight: 700;
  border: 2px solid rgba(0,0,0,0.05);
  transition: all var(--transition-normal);
}

.btn-retake:hover {
  background-color: rgba(0,0,0,0.02);
}

/* Loading Animation */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: var(--text-muted);
  font-weight: 500;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(0,0,0,0.1);
  border-radius: 50%;
  border-top-color: var(--primary-color);
  animation: spin 1s ease-in-out infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
