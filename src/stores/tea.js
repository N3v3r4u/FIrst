import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTeaStore = defineStore('tea', () => {
  //Состояние для данных API
  const posts = ref([])
  const loading = ref(false)

  //Посты
  async function fetchPosts() {
    loading.value = true
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      posts.value = await response.json()
    } catch (error) {
      console.error('Ошибка загрузки:', error)
    } finally {
      loading.value = false
    }
  }

  //Отправка отзыва
  async function submitReview(review) {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(review)
    })
    return await response.json()
  }

  return { posts, loading, fetchPosts, submitReview }
})
