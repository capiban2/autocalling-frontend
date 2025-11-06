import { createApp } from 'vue'
// import { createLogger } from 'vue-logger-plugin';
import {VueLogger, vlOptions} from './logger.js'
// import Vue from 'vue';
import App from './App.vue'
import router from './router/index'
import store from './store'



createApp(App)
  .use(store)
  .use(router)
  .use(VueLogger, vlOptions)
  // .use(createLogger())
  .mount('#app')
