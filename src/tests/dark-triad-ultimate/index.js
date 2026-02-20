export default [
    {
        path: '/test/dark-triad-ultimate',
        name: 'DarkTriadUltimateIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/dark-triad-ultimate/question',
        name: 'DarkTriadUltimateQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/dark-triad-ultimate/result',
        name: 'DarkTriadUltimateResult',
        component: () => import('./views/Result.vue')
    }
]
