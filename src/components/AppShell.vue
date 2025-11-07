<script setup lang="ts">
import CustomNav from './CustomNav.vue';
</script>

<template>
    <div>
        <CustomNav />
        <div class="container is-fluid mt-5">
            <RouterView />
        </div>
    </div>
</template>
