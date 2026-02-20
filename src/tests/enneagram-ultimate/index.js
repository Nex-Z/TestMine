export default [
    {
        path: '/test/enneagram-ultimate',
        name: 'EnneagramUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/enneagram-ultimate/question',
        name: 'EnneagramUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/enneagram-ultimate/result',
        name: 'EnneagramUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
