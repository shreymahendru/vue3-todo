<script setup lang="ts">
import { InjectionSymbols } from '@/injection-symbols';
import { Routes } from '@/router/routes';
import type { Todo } from '@/sdk/proxies/todo/todo';
import type { TodoService } from '@/sdk/services/todo-service/todo-service';
import { computed, inject, ref, watch, type Ref } from 'vue';
import { useRouter } from 'vue-router';
import TodoForm, { type TodoFormData } from './components/TodoForm.vue';

const props = defineProps({
    todoId: String
});

const todoService = inject(InjectionSymbols.scope)!.resolve<TodoService>("TodoService");

const formValue: Ref<TodoFormData> = ref({
    title: "",
    description: ""
});

const existingTodo: Ref<Todo | null> = ref(null);
const isNew = computed(() => existingTodo.value == null);

watch(() => props.todoId, async (todoId) =>
{
    if (todoId != null && todoId.isNotEmptyOrWhiteSpace())
    {
        // Edit mode: fetch existing todo
        existingTodo.value = await todoService.getTodo(todoId);

        formValue.value = {
            title: existingTodo.value.title,
            description: existingTodo.value.description ?? ""
        }
    }
}, { immediate: true })


const router = useRouter();
async function onSubmit(): Promise<void>
{
    const { title, description } = formValue.value;
    if (existingTodo.value != null)
        await existingTodo.value.update(title, description)
    else
        await todoService.createTodo(title, description)

    router.push({
        name: Routes.listTodos.name,
        query: {}
    })
}

</script>


<template>
    <h1 class="title">
        {{ isNew ? "Add" : "Update" }}
    </h1>
    <TodoForm v-model="formValue" @submit="onSubmit" />
</template>
