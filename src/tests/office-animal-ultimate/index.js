export default [
    {
        path: '/test/office-animal-ultimate',
        name: 'OfficeAnimalUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/office-animal-ultimate/question',
        name: 'OfficeAnimalUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/office-animal-ultimate/result',
        name: 'OfficeAnimalUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
