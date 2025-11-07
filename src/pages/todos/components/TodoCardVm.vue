<script setup lang="ts">
import type { Todo } from '@/sdk/proxies/todo/todo';
import { type PropType } from 'vue';
import type { TodoViewModel } from './todo-view-model';
import { useLegacyComponentVm } from '@/legacy/use-legacy-vm';

const props = defineProps({
    value: {
        type: Object as PropType<Todo>,
        required: true
    }
});

const emit = defineEmits<{
    todoDeleted: [id: string]
}>();

const vm = useLegacyComponentVm<TodoViewModel>("TodoViewModel", props, emit);
</script>

<template>
    <div class="todo-view">
        <div class="card">
            <header class="card-header">
                <p class="card-header-title">
                    {{ vm.todo.title }}
                </p>
                <div v-show="vm.todo.isCompleted" class="card-header-icon" aria-label="more options">
                    <span class="icon">
                        <i class="material-icons">done</i>
                    </span>
                </div>
            </header>
            <div class="card-content">
                <div class="content">
                    {{ vm.todo.description }}
                </div>
            </div>
            <footer class="card-footer">
                <a v-show="!vm.todo.isCompleted" href="#" class="card-footer-item"
                    v-on:click.prevent="vm.completeTodo">Complete</a>
                <a href="#" class="card-footer-item" v-on:click.prevent="vm.editTodo">Edit</a>
                <a href="#" class="card-footer-item" v-on:click.prevent="vm.deleteTodo">Delete</a>
            </footer>
        </div>
    </div>
</template>
