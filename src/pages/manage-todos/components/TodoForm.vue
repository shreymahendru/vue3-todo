<script setup lang="ts">
import { Routes } from '@/router/routes';
import { Validator } from '@nivinjoseph/n-validate';
import { ref, watch, type PropType } from 'vue';

export interface TodoFormData
{
    title: string;
    description: string;
}

const model = defineModel({
    required: true,
    type: Object as PropType<TodoFormData>,
});

const emit = defineEmits<{
    submit: []
}>()


const validator = ref(initializeValidator());

watch(model, () => validate(), {
    deep: true,
})

function submit(): void
{
    validator.value.enable();
    if (!validate())
        return;

    emit("submit");
}

function validate(): boolean
{
    validator.value.validate(model.value);
    return validator.value.isValid
}

function initializeValidator(): Validator<TodoFormData>
{
    const validator = new Validator<TodoFormData>(true);

    validator
        .prop("title")
        .isRequired().withMessage("The title field is required.")
        .isString()
        .hasMaxLength(50);

    validator
        .prop("description")
        .isOptional()
        .isString()
        .hasMaxLength(150);

    return validator;
}

</script>

<template>
    <form>
        <div class="field">
            <label class="label">Title</label>
            <div class="control">
                <input class="input" type="text" v-model="model.title" placeholder="Title">
            </div>
            <p class="help is-danger">{{ validator.errors.title }}</p>
        </div>

        <div class="field">
            <label class="label">Description</label>
            <div class="control">
                <textarea class="textarea" v-model="model.description" placeholder="description"></textarea>
            </div>
            <p class="help is-danger">{{ validator.errors.description }}</p>
        </div>

        <div class="field is-grouped">
            <div class="control">
                <button class="button is-link" v-on:click.prevent="submit"
                    v-bind:disabled="validator.hasErrors">Save</button>
            </div>
            <div class="control">
                <RouterLink class="button is-text" :to="Routes.listTodos">Cancel</RouterLink>
            </div>
        </div>

        <!-- <p class="help is-danger" v-show="hasErrors">Please fix all errors</p> -->
    </form>
</template>
