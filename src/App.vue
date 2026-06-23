<template>
  <div>
    <nav>
      <router-link to="/">История чая</router-link>
      <router-link to="/api">API данные</router-link>
      <router-link to="/review">Написать отзыв</router-link>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
/* === ОБЩИЕ СТИЛИ ДЛЯ ВСЕГО ПРИЛОЖЕНИЯ === */

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: Arial, sans-serif;
  background: #f5f5f5;
  color: #333;
}

/* Навигация */
nav {
  background: #333;
  padding: 15px;
  display: flex;
  gap: 15px;
}

nav a {
  color: #fff;
  text-decoration: none;
  padding: 5px 10px;
}

nav a:hover { color: #4caf50; }

.router-link-active { 
  color: #4caf50 !important; 
  font-weight: bold; 
}

/* Контент */
main {
  max-width: 700px;
  margin: 30px auto;
  padding: 0 15px;
}

/* Кнопки */
button {
  background: #4caf50;
  color: #fff;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;
}

button:disabled { 
  opacity: 0.5; 
  cursor: not-allowed; 
}

button:hover:not(:disabled) { 
  background: #45a049; 
}

/* Формы */
input, textarea {
  width: 100%;
  padding: 10px;
  margin: 5px 0 15px;
  border: 1px solid #ddd;
  font-size: 14px;
  font-family: Arial, sans-serif;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #4caf50;
}

label { font-weight: bold; }

/* Сообщения */
.success {
  background: #d4edda;
  padding: 15px;
  margin-top: 15px;
}

.info {
  background: #d1ecf1;
  padding: 15px;
}

/* Заголовки */
h1 { margin-bottom: 20px; }
h2 { margin-bottom: 10px; }
h3 { margin-bottom: 10px; }
</style>

