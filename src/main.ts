import './assets/main.css'
import 'quasar/src/css/index.sass'
import '@quasar/extras/material-icons/material-icons.css'


import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { Quasar, Notify } from 'quasar'

import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/authStore'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(Quasar, {
  plugins: {
    Notify
  }
})
useAuthStore().loadUserFromStorage()

app.mount('#app')
