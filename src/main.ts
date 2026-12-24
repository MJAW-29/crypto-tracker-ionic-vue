import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import axios from 'axios';
import VueAxios from 'vue-axios';

import { IonicVue } from '@ionic/vue';

import './theme/variables.css';

const app = createApp(App)
  .use(IonicVue)
  .use(VueAxios, axios)
  .use(router);

app.mount('#app');
