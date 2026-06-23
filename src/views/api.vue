<template>
  <div>
    <h1>Посты с JSONPlaceholder</h1>
    <button @click="teaStore.fetchPosts()">
      Загрузить посты
    </button>
    <div v-if="teaStore.posts.length > 0">
      <div v-for="post in teaStore.posts" :key="post.id" class="post-card">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </div>
    </div>
    <p v-if="!teaStore.posts.length && !teaStore.loading">
      Нажмите кнопку, чтобы загрузить данные
    </p>
  </div>
</template>

<script setup>
import { useTeaStore } from '../stores/tea'
const teaStore = useTeaStore()
</script>