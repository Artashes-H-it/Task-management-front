import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Tasks from '../pages/Tasks.vue'
import NotFound from '../pages/NotFound.vue'
import MainLayout from "../layouts/MainLayout.vue";
import Login from "../pages/auth/Login.vue";

const routes = [
    {
        path: '/',
        component: MainLayout,
        children: [
            {
                path: '',
                name: 'home',
                component: Home
            },
            {
                path: 'about',
                name: 'about',
                component: About
            },
            {
                path: 'tasks',
                name: 'tasks',
                component: Tasks,
                meta: { requiresAuth: true }
            },
            {
                path: 'login',
                name: 'login',
                component: Login
            }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFound
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const isLoggedIn = !!localStorage.getItem('token')

    if (to.meta.requiresAuth && !isLoggedIn) {
        next({ name: 'login' })
    } else {
        next()
    }
})
export default router