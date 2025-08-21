import { createApp } from 'vue'
import App from './App.vue'
import './theme/main.css'
import { createPinia } from 'pinia'

createApp(App).use(createPinia()).mount('#app')