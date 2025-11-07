<script setup lang="ts">
import { useLegacyComponentVm } from '@/legacy/use-legacy-vm';
import type { SimpleInputViewModel } from './simple-input-view-model';

const props = defineProps({
    // modelValue: {
    //     type: String,
    //     // default: '',
    //     required: true
    // },
    placeholder: {
        type: String,
        default: 'Enter text...',
    },
    label: {
        type: String,
        default: undefined
    }
});

defineModel();
// console.log(model);

console.log(props);

const emit = defineEmits<{
    'update:modelValue': [value: string],
    'cleared': []
}>();

const vm = useLegacyComponentVm<SimpleInputViewModel>("SimpleInputViewModel", props, emit);
</script>

<template>
    <div class="simple-input-component">
        <label v-if="vm.label" class="label">{{ vm.label }}</label>
        <div class="control">
            <input class="input" type="text" :value="vm.value" :placeholder="vm.placeholder" @input="vm.handleInput" />
        </div>
        <div class="help">
            <span>Characters: {{ vm.characterCount }}</span>
            <button v-if="vm.value.length > 0" class="button is-small is-text" @click="vm.clear">
                Clear
            </button>
        </div>
    </div>
</template>

<style scoped>
.simple-input-component
{
    margin-bottom: 1rem;
}

.help
{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.25rem;
    font-size: 0.875rem;
    color: #7a7a7a;
}

.help button
{
    padding: 0.25rem 0.5rem;
}
</style>
