
import { createApp } from 'vue';
import App from './App.vue';
import axios from 'axios';
import { createPinia } from 'pinia';
import router from './router';

axios.defaults.baseURL = 'http://localhost:8081/formateur/affichetFormateur';

const app = createApp(App);
app.config.globalProperties.$axios = axios;

const pinia = createPinia();
app.use(pinia);
app.use(router);
app.mount('#app');
