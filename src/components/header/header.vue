<script setup>
import { RouterLink } from 'vue-router';
import { ref } from "vue"
import inDrive from "@/assets/inDrive.png"
const isOpen = ref(false)
</script>

<template>
    <header class="bg-transparent backdrop-blur-md shadow-md fixed w-full z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">

                <!-- Logo -->
                <RouterLink to="/" class="text-2xl font-bold text-blue-600">
                    <img :src="inDrive" alt="JobConnect Logo" class="max-h-32">
                </RouterLink>

                <!-- Desktop Menu -->
                <nav class="hidden md:flex space-x-8 bg-neutral-100/70 px-6 py-2 rounded-full">
                    <RouterLink to="/" class="text-gray-700 hover:text-blue-600">Home</RouterLink>
                    <RouterLink to="/jobs" class="text-gray-700 hover:text-blue-600">Jobs</RouterLink>
                    <RouterLink to="/about" class="text-gray-700 hover:text-blue-600">About</RouterLink>
                    <RouterLink to="/contact" class="text-gray-700 hover:text-blue-600">Contact</RouterLink>
                </nav>

                <!-- CTA Button -->
                <div class="hidden md:block">
                    <RouterLink to="/post-job"
                        class="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-800 transition">
                        Post a Job
                    </RouterLink>
                </div>

                <!-- Mobile Menu Button -->
                <button @click="isOpen = !isOpen" class="md:hidden text-gray-700 focus:outline-none">
                    <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="isOpen" class="md:hidden bg-white shadow-md">
            <nav class="px-4 pt-4 pb-6 space-y-3">
                <RouterLink to="/" class="block text-gray-700 hover:text-blue-600">Home</RouterLink>
                <RouterLink to="/jobs" class="block text-gray-700 hover:text-blue-600">Jobs</RouterLink>
                <RouterLink to="/about" class="block text-gray-700 hover:text-blue-600">About</RouterLink>
                <RouterLink to="/contact" class="block text-gray-700 hover:text-blue-600">Contact</RouterLink>
                <RouterLink to="/post-job"
                    class="block w-full text-center px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition">
                    Post a Job
                </RouterLink>
            </nav>
        </div>
    </header>
</template>

<style scoped>
</style>