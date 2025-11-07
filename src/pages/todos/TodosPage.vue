<script setup lang="ts">
import { InjectionSymbols } from '@/injection-symbols';
import type { Todo } from '@/sdk/proxies/todo/todo';
import type { TodoService } from '@/sdk/services/todo-service/todo-service';
import { inject, onMounted, ref } from 'vue';
import TodoCard from './components/TodoCard.vue';


const todoService = inject(InjectionSymbols.scope)!.resolve<TodoService>("TodoService");

const todos = ref<ReadonlyArray<Todo>>([])


async function loadTodos(): Promise<void>
{
    console.log("Loading todo");
    todos.value = await todoService.getTodos()
}

onMounted(async () =>
{
    await loadTodos();
})

</script>



<template>
    <div class="list-todos-view">
        <h1 class="title">My Todos</h1>
        <div class="columns is-multiline">
            <div class="column is-one-quarter" v-for="t in todos" :key="t.id">
                <TodoCard :todo="t" @todo-deleted="loadTodos" />
            </div>
        </div>
    </div>
</template>


<style scoped></style>
