import { createMemoryHistory, createRouter } from 'vue-router';
// import store from '@/store';
import { mapGetters } from 'vuex';
import Statistics from '@/components/Statistics.vue';
import LinesConfiguration from '@/components/LinesConfiguration.vue';
import Manipulator from '@/components/Manipulator.vue';
import Auth from '@/components/Auth.vue';
import MainPage from '@/components/MainPage.vue';

// import { useLogger } from 'vue-logger-plugin';
// import NotFound from '@/components/NotFound.vue';

const routes =   [
    {
      path: '/statistics',
      component:  Statistics,
      meta: {
        requiresAuth: true
      },
    },
    {
      path: '/lines-configuration',
      component: LinesConfiguration,
      meta: {
        requiresAuth: true
      },
    },
    {
      path: '/control-unit',
      component: Manipulator,
      meta: {
        requiresAuth: true
      },

    },
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      component: Auth,
      meta: {
        requiresAuth: false,
      },
    },
    {
      path: '/main-page',
      component: MainPage,
      meta: {
        requiresAuth: true
      },
    },
    // {
    //   path: '/not-found
    // },
]

const router =  createRouter({
  history: createMemoryHistory(),
  routes,
});

// import { logger } from '../logger.js';

router.beforeEach((to,from, next)=>{
  // logger.error('TEST TEST')
  const isLogged = mapGetters('auth', ['isLoggedIn']);
  if(to.matched.some(record => record.meta.requiresAuth)){
    // const log  = useLogger();
    // log.info(isLogged);
    // log.info("TEST");
    // logger.error('TEST TEST')
    if(isLogged){

      next();
      return;
    }
    next('/login');
  }else{
    if(isLogged && to.name === '/')
      return {name : "main-page"}
    if(from.meta.requiresAuth)
      next('/main')
    else
      next();
  }
})

export default router;
