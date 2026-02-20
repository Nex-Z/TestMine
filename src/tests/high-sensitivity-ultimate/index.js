export default [
    {
        path: '/test/high-sensitivity-ultimate',
        name: 'HighSensitivityUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/high-sensitivity-ultimate/question',
        name: 'HighSensitivityUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/high-sensitivity-ultimate/result',
        name: 'HighSensitivityUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
