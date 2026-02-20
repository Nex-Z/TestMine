export default [
    {
        path: '/test/imposter-syndrome-ultimate',
        name: 'ImposterSyndromeUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/imposter-syndrome-ultimate/question',
        name: 'ImposterSyndromeUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/imposter-syndrome-ultimate/result',
        name: 'ImposterSyndromeUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
