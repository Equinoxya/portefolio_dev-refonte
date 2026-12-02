import '@fontsource-variable/baloo-2/wght.css'
import '@fontsource-variable/nunito/wght.css'
import '@fontsource-variable/pixelify-sans/wght.css'
import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
