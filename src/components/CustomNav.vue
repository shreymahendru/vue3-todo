<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { Routes } from '@/router/routes';

const isMenuActive = ref(false);


</script>

<template>
    <nav class="navbar is-primary" role="navigation" aria-label="main navigation">
        <div class="navbar-brand">
            <RouterLink to="/" class="navbar-item">
                <strong>Todo App</strong>
            </RouterLink>
        </div>

        <div class="navbar-menu" :class="{ 'is-active': isMenuActive }">
            <div class="navbar-start">
                <RouterLink :to="Routes.listTodos" class="navbar-item">
                    All Todos
                </RouterLink>
                <RouterLink :to=Routes.listTodoVm class="navbar-item">
                    All Todos VM
                </RouterLink>

                <RouterLink :to=Routes.manageTodo class="navbar-item">
                    Create Todo
                </RouterLink>

                <RouterLink :to=Routes.manageTodoVm class="navbar-item">
                    Create Todo Vm
                </RouterLink>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.navbar-item.router-link-active
{
    background-color: rgba(0, 0, 0, 0.1);
}
</style>
