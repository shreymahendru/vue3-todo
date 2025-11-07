<script setup lang="ts">
import { userLegacyPageVm } from '@/legacy/use-legacy-vm';
import type { ListTodosViewModel } from './todo-list-view-model';
import TodoCardVm from './components/TodoCardVm.vue';



const vm = userLegacyPageVm<ListTodosViewModel>("ListTodosViewModel")

</script>

<template>
    <div class="list-todos-view">
        <!-- <nav class="navbar" role="navigation" aria-label="main navigation">
            <div class="navbar-brand">
                <router-link to="/manage" class="button is-primary create-todo-button">Create Todo</router-link>
            </div>
        </nav> -->

        <div class="todo-container">
            <h1>hello?? {{ vm.isChanged }}</h1>
            <!-- <h1 v-for="todo in vm.todos" v-bind:key="todo.id" class="is-white"> {{ todo.title }}</h1> -->
            <TodoCardVm :value="todo" v-for="todo in vm.todos" v-bind:key="todo.id">
            </TodoCardVm>
        </div>
    </div>
</template>
