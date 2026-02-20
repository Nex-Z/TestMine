export default [
    {
        path: '/test/burnout-ultimate',
        name: 'BurnoutUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/burnout-ultimate/question',
        name: 'BurnoutUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/burnout-ultimate/result',
        name: 'BurnoutUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
