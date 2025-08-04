import { createApp } from 'vue'
import App from './App.vue'

import './assets/style.css'

import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const options = {
    // You can set your default options here
};

const app = createApp(App)
app.use(Toast, options)
app.mount('#app')
