<script setup lang="ts">
import { userLegacyPageVm } from '@/legacy/use-legacy-vm';
import type { ManageTodoViewModel } from './manage-todo-view-model';
import SimpleInput from '@/components/SimpleInput.vue';

const vm = userLegacyPageVm<ManageTodoViewModel>("ManageTodoViewModel")

</script>


<template>
    <div class="manage-todo-view">
        <h1 class="title">
            {{ vm.isNew ? "Add" : "Update" }}
        </h1>

        <form>
            <div class="field">
                <label class="label">Title</label>
                <div class="control">
                    <input class="input" type="text" v-model="vm.title" placeholder="Title">
                </div>
                <p class="help is-danger">{{ vm.errors.title }}</p>
            </div>

            <div class="field">
                <label class="label">Description</label>
                <div class="control">
                    <textarea class="textarea" v-model="vm.description" placeholder="description"></textarea>
                </div>
                <p class="help is-danger">{{ vm.errors.description }}</p>
            </div>

            <div class="field is-grouped">
                <div class="control">
                    <button class="button is-link" v-on:click.prevent="vm.save"
                        v-bind:disabled="vm.hasErrors">Save</button>
                </div>
                <div class="control">
                    <router-link class="button is-text" to="/todos">Cancel</router-link>
                </div>
            </div>

            <p class="help is-danger" v-show="vm.hasErrors">Please fix all errors</p>
        </form>


        <!-- Test the legacy component with v-model -->
        <div class="box" style="margin-bottom: 2rem;">
            <h2 class="subtitle">Test Legacy Component v-model</h2>
            <SimpleInput v-model="vm.title" label="Test Input" placeholder="Type something..."
                @cleared="() => console.log('Input cleared!')" />
            <div class="notification is-info is-light">
                <strong>Current value:</strong> {{ vm.title }}
            </div>
        </div>
    </div>
</template>
