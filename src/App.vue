<script setup lang="js">
import { RouterView } from 'vue-router';
import Header from './components/header/header.vue'; 
import Footer from './components/Footer/Footer.vue';
</script>

<template>
  <Header />
  <RouterView />
  <Footer/>
</template>