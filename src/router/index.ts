import { createRouter, createWebHistory } from 'vue-router'
import { Routes } from './routes'
import TodosPage from '@/pages/todos/TodosPage.vue'
import ManageTodo from '@/pages/manage-todos/ManageTodo.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            redirect: Routes.initialRoute.path
        },
        {
            ...Routes.listTodos,
            props: true,
            component: TodosPage
        },
        {
            ...Routes.manageTodo,
            props: true,
            component: ManageTodo
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: Routes.unknownRoute.path
        }
    ],
})

export default router
