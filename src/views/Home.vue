<template>
  <div class="home-container">
    <header class="header">
      <h1 class="title">探索自我</h1>
      <p class="subtitle">发现隐藏在内心深处的另一个你</p>
    </header>

    <main class="test-list">
      <div 
        v-for="test in tests" 
        :key="test.id" 
        class="test-card"
        @click="goToTest(test.path)"
      >
        <div class="card-content">
          <div class="card-icon" :class="test.colorClass">
            <span class="icon-text">{{ test.icon }}</span>
          </div>
          <div class="card-info">
            <h2 class="card-title">{{ test.title }}</h2>
            <p class="card-desc">{{ test.description }}</p>
          </div>
        </div>
        <div class="card-action">
          <span>开始测试</span>
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const tests = ref([
  {
    id: 'mbti-ultimate',
    title: '荣格八维性格深度映射',
    description: '超越四个字母的标签，深入潜意识的齿轮。通过 15 道极具痛点的压测题，精准锚定你的核心内驱动力。',
    path: '/test/mbti-ultimate',
    icon: '🔮',
    colorClass: 'bg-gradient-secondary'
  },
  {
    id: 'deep-sea-ultimate',
    title: '深渊物种心理侧写',
    description: '潜入意识的马里亚纳海沟，直面你最原始的社交掠夺性与深渊耐受力。极度致郁的黑暗性格测试。',
    path: '/test/deep-sea-ultimate',
    icon: '🦑',
    colorClass: 'bg-gradient-dark'
  },
  {
    id: 'family-tie-ultimate',
    title: '原生家庭羁绊图谱',
    description: '潜意识的刺青：解码你潜藏的依恋恐惧与代际创伤。直面内心深处那个被遗忘的小孩。',
    path: '/test/family-tie-ultimate',
    icon: '🏚️',
    colorClass: 'bg-gradient-ash'
  },
  {
    id: 'office-animal-ultimate',
    title: '生死局职场生态位探测',
    description: '扔掉无伤大雅的性格分类！精准榨出你的向上管理天赋、背锅护甲和硬核变现执行力。',
    path: '/test/office-animal-ultimate',
    icon: '🏢',
    colorClass: 'bg-gradient-dark' /* Can reuse dark since it matches dark red vibe */
  },
  {
    id: 'enneagram-ultimate',
    title: '九型人格深层潜意识解码',
    description: '通过 15 个触及潜意识底线的深度拷问，精确命中驱动你的核心恐惧与防御机制。',
    path: '/test/enneagram-ultimate',
    icon: '🔮',
    colorClass: 'bg-gradient-psychedelic'
  },
  {
    id: 'dark-triad-ultimate',
    title: '暗黑三角人格极夜测写',
    description: '剥离道德滤镜，直面你潜意识里的马基雅维利主义、极度自恋与冰冷精神病态。',
    path: '/test/dark-triad-ultimate',
    icon: '🗡️',
    colorClass: 'bg-gradient-gothic'
  },
  {
    id: 'burnout-ultimate',
    title: '深度职业倦怠濒死度透析',
    description: '当心跳只为了打卡而跳动，探索你在长期自我剥削中的「情绪耗竭」与「死寂去人性化」。',
    path: '/test/burnout-ultimate',
    icon: '🪫',
    colorClass: 'bg-gradient-dust'
  },
  {
    id: 'love-languages-ultimate',
    title: '五大爱语硬核解析',
    description: '扔掉温吞水鸡汤，通过直击灵魂的修罗场硬核解码你们之间最底层的「爱之接收频率」。',
    path: '/test/love-languages-ultimate',
    icon: '💕',
    colorClass: 'bg-gradient-love'
  },
  {
    id: 'imposter-syndrome-ultimate',
    title: '极致冒充者穿透',
    description: '停下虚伪的谦虚，直视你内心因“我不配”而产生的「能力否定」与「过劳防卫」黑洞。',
    path: '/test/imposter-syndrome-ultimate',
    icon: '🎭',
    colorClass: 'bg-gradient-imposter'
  },
  {
    id: 'high-sensitivity-ultimate',
    title: '高敏感人群终极测写',
    description: '世界对你而言，是否总是开着最高清而且无法静音的感官放大器？解析你的「感官超载」阈值。',
    path: '/test/high-sensitivity-ultimate',
    icon: '🌊',
    colorClass: 'bg-gradient-sens'
  },
  {
    id: 'mental-age',
    title: '心理年龄测试',
    description: '真正让你老去的是神经突触的固化。通过15个高精度生活情境剥析，精准测算你大脑皮层的真实年龄段。',
    path: '/test/mental-age',
    icon: '🧠',
    colorClass: 'bg-gradient-primary'
  }
]);

const goToTest = (path) => {
  router.push(path);
};
</script>

<style scoped>
.home-container {
  padding: 40px 20px;
  min-height: 100vh;
  background-color: var(--bg-color);
}

.header {
  text-align: center;
  margin-bottom: 50px;
  margin-top: 20px;
}

.title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--primary-color);
  margin-bottom: 10px;
  letter-spacing: -0.5px;
}

.subtitle {
  font-size: 1.1rem;
  color: var(--text-muted);
}

.test-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.test-card {
  background: var(--card-bg);
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  cursor: pointer;
  border: 1px solid rgba(0,0,0,0.03);
  position: relative;
  overflow: hidden;
}

.test-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
  border-color: rgba(0,0,0,0.08);
}

.card-content {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: inset 0 -2px 5px rgba(0,0,0,0.1);
}

.icon-text {
  font-size: 1.8rem;
}

.card-info {
  flex: 1;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 6px;
}

.card-desc {
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.card-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid rgba(0,0,0,0.05);
  font-weight: 600;
  color: var(--primary-color);
  font-size: 0.95rem;
  transition: color var(--transition-fast);
}

.test-card:hover .card-action {
  color: var(--secondary-color);
}

.test-card:hover .card-action svg {
  transform: translateX(4px);
}

.card-action svg {
  transition: transform var(--transition-fast);
}

.bg-gradient-primary {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
}

.bg-gradient-secondary {
  background: linear-gradient(135deg, #1A1A2E 0%, #00F0FF 100%);
}

.bg-gradient-dark {
  background: linear-gradient(135deg, #1A2F4C 0%, #050B14 100%);
}
</style>
