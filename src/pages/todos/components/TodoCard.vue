<script setup lang="ts">
import { Routes } from '@/router/routes';
import type { Todo } from '@/sdk/proxies/todo/todo';
import { type PropType } from 'vue';
import { useRouter } from 'vue-router';

const props = defineProps({
    todo: {
        type: Object as PropType<Todo>,
        required: true
    }
})

const emit = defineEmits<{
    todoDeleted: [id: string]
}>()

const router = useRouter()


async function completeTodo(): Promise<void>
{
    await props.todo.complete();
}

async function editTodo(): Promise<void>
{
    router.push({
        name: Routes.manageTodo.name,
        params: {
            todoId: props.todo.id,
        }
    });
}

async function deleteTodo(): Promise<void>
{
    await props.todo.delete();

    emit("todoDeleted", props.todo.id)
}
</script>



<template>
    <div class="card">
        <header class="card-header">
            <p class="card-header-title">
                {{ todo.title }}
            </p>
            <div v-show="todo.isCompleted" class="card-header-icon" aria-label="more options">
                <span class="icon">
                    <i class="material-icons">done</i>
                </span>
            </div>
        </header>
        <div class="card-content">
            <div class="content">
                {{ todo.description }}
            </div>
        </div>
        <footer class="card-footer">
            <a v-show="!todo.isCompleted" href="#" class="card-footer-item" @click.prevent="completeTodo">Complete</a>
            <a href="#" class="card-footer-item" v-on:click.prevent="editTodo">Edit</a>
            <a href="#" class="card-footer-item" v-on:click.prevent="deleteTodo">Delete</a>
        </footer>
    </div>
</template>
