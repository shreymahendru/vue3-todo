import { createRouter, createWebHistory } from 'vue-router'
import { Routes } from './routes'
import TodosPage from '@/pages/todos/TodosPage.vue'
import ManageTodo from '@/pages/manage-todos/ManageTodo.vue'
import TodosVm from '@/pages/todos/TodosVm.vue'
import ManageTodoVm from '@/pages/manage-todos/ManageTodoVm.vue'

export const router = createRouter({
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
            ...Routes.listTodoVm,
            // props: true,
            component: TodosVm
        },
        {
            ...Routes.manageTodo,
            props: true,
            component: ManageTodo
        },
        {
            ...Routes.manageTodoVm,
            props: true,
            component: ManageTodoVm
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: Routes.unknownRoute.path
        }
    ],
})

