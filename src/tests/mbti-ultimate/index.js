export default [
    {
        path: '/test/mbti-ultimate',
        name: 'MbtiUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/mbti-ultimate/question',
        name: 'MbtiUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/mbti-ultimate/result',
        name: 'MbtiUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
