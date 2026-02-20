export default [
    {
        path: '/test/deep-sea-ultimate',
        name: 'DeepSeaUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/deep-sea-ultimate/question',
        name: 'DeepSeaUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/deep-sea-ultimate/result',
        name: 'DeepSeaUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
