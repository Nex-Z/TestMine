export default [
    {
        path: '/test/mental-age',
        name: 'MentalAgeIntro',
        component: () => import('./views/Intro.vue')
    },
    {
        path: '/test/mental-age/q/:id',
        name: 'MentalAgeQuestion',
        component: () => import('./views/Question.vue')
    },
    {
        path: '/test/mental-age/result',
        name: 'MentalAgeResult',
        component: () => import('./views/Result.vue')
    }
];
