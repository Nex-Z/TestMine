import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import mentalAgeRoutes from '../tests/mental-age/index.js';
import mbtiRoutes from '../tests/mbti-ultimate/index.js';
import deepSeaRoutes from '../tests/deep-sea-ultimate/index.js';
import familyTieRoutes from '../tests/family-tie-ultimate/index.js';
import officeAnimalRoutes from '../tests/office-animal-ultimate/index.js';
import enneagramRoutes from '../tests/enneagram-ultimate/index.js';
import darkTriadRoutes from '../tests/dark-triad-ultimate/index.js';
import burnoutRoutes from '../tests/burnout-ultimate/index.js';
import loveLanguagesRoutes from '../tests/love-languages-ultimate/index.js';
import imposterRoutes from '../tests/imposter-syndrome-ultimate/index.js';
import highSensRoutes from '../tests/high-sensitivity-ultimate/index.js';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  // 动态合并各个测试模块的路由
  ...mentalAgeRoutes,
  ...mbtiRoutes,
  ...deepSeaRoutes,
  ...familyTieRoutes,
  ...officeAnimalRoutes,
  ...enneagramRoutes,
  ...darkTriadRoutes,
  ...burnoutRoutes,
  ...loveLanguagesRoutes,
  ...imposterRoutes,
  ...highSensRoutes
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

export default router;
