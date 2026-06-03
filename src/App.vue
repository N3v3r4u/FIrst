<script setup lang="ts"></script>

<template>
  <div id="app">
    <nav>
      <router-link to="/">Главная</router-link> |
      <router-link to="/about">О нас</router-link> |
      <router-link to="/contact">Контакты</router-link> |
      <router-link to="/gallery">Галерея</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style scoped>
nav {
  padding: 10px;
  margin-bottom: 20px;
}
a {
  margin: 0 5px;
}
.router-link-active {
  font-weight: bold;
}
</style>
