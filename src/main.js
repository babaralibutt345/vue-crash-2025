import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css' // <-- make sure this path is correct
import 'primeicons/primeicons.css'


// Import Router File

import router from './router'

// when using router change this line
// createApp(App).mount('#app')


const app = createApp(App)
app.use(router);
app.mount('#app')
