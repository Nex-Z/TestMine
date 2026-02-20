export default [
    {
        path: '/test/love-languages-ultimate',
        name: 'LoveLanguagesUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/love-languages-ultimate/question',
        name: 'LoveLanguagesUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/love-languages-ultimate/result',
        name: 'LoveLanguagesUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
