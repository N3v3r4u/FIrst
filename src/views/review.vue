<template>
  <div>
    <h1>Написать отзыв</h1>
    <form @submit.prevent="handleSubmit">
      <div>
        <label for="name">Ваше имя:</label>
        <input 
          id="name" 
          v-model="form.title" 
          type="text" 
          required 
          placeholder="Введите имя"
        />
      </div>
      <div>
        <label for="email">Email:</label>
        <input 
          id="email" 
          v-model="form.email" 
          type="email" 
          required 
          placeholder="email@example.com"
        />
      </div>
      <div>
        <label for="message">Отзыв:</label>
        <textarea 
          id="message" 
          v-model="form.body" 
          rows="5" 
          required 
          placeholder="Напишите ваш отзыв..."
        ></textarea>
      </div>
      <button type="submit">
        Отправить
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useTeaStore } from '../stores/tea'

const teaStore = useTeaStore()
const submitting = ref(false)
const response = ref(null)

// Начальное состояние формы
const form = reactive({
  title: '',
  email: '',
  body: ''
})

// Отправка формы
async function handleSubmit() {
  submitting.value = true
  response.value = null
  
  try {
    const result = await teaStore.submitReview({
      title: form.title,
      email: form.email,
      body: form.body,
      userId: 1
    })
    
    response.value = result
    
    // Очистка формы
    form.title = ''
    form.email = ''
    form.body = ''
  } catch (error) {
    console.error('Ошибка отправки:', error)
  } finally {
    submitting.value = false
  }
}
</script>