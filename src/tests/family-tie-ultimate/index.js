export default [
    {
        path: '/test/family-tie-ultimate',
        name: 'FamilyTieUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/family-tie-ultimate/question',
        name: 'FamilyTieUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/family-tie-ultimate/result',
        name: 'FamilyTieUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
