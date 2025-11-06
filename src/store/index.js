import { createStore } from 'vuex';
import createPersistedState from 'vuex-persistedstate';
import { seedData } from './seed';
import { conf_dev } from './configuration'
import { conf_prod } from './configuration';
// import axios from 'axios';

const FrequencyEntityModule = {
  namespaced: true,
  state () {
    return {
      current_frequency: 2
    }
  },
  mutations: {
    setFrequency(state,new_freq){
      state.current_frequency = new_freq;
    }
  },
  getters: {
    getFrequency: state => state.current_frequency,

  },
  actions: {},
}

const ConfigurationModule = {
  namespaced:true,
  state() {
    return {
      conf : (process.env?.AUTOCALLING_STAGE == 'prod' ? conf_prod : conf_dev)
    }
  },
  getters: {
    getAcallMeta: (state) =>  {
      let resp = state.conf.services.acall;
      return {
        port: resp.port,
        host: resp.host
      };
    },
    getAcallRoutes: (state) =>  {
      return state.conf.services.acall.routes;
    }
  },
  actions: {},
  mutations: {}
}

const LinesConfigModule ={
  namespaced: true,
  state() {
    return{
      seedData,
      linesCountUpperBorder : 40,
    }
  },
  mutations: {
    mutateLinesCount(state, payload) {
      // state.seedData[payload.id].lines_count += payload.amount;
      state.seedData.find(item => item.id === payload.id).lines_count += payload.amount;
    },
    setLinesCount(state, payload) {
      state.seedData.find(item => item.id === payload.id).lines_count = payload.new_lines_count;
    }
  },
  getters: {
    // getById: (state) => (id) => {
    //   return state.seedData.find(item => item.id === id)
    // },
     getById: (state) => {
    return state.seedData;
  },
  },
  actions: {
  },
}

const AuthStore = {
  namespaced: true,
  state (){ 
    return {
      user: null,
      token: null
    }
  },
  mutations: {
    setUser(state,user){
      state.user = user;
    },
    setToken(state, token){
      state.token= token;
    },
  },
  actions:{},
  getters:{
    isLoggedIn(state){
      return !!state.token;
    },
  },

  plugins: [createPersistedState()],
}

const store = createStore({
  modules: {
    auth: AuthStore,
    lines: LinesConfigModule,
    freq: FrequencyEntityModule,
    conf: ConfigurationModule,
  }
})
// const store = createStore({
//   state (){ 
//     return {
//       user: null,
//       token: null
//     }
//   },
//   mutations: {
//     setUser(state,user){
//       state.user = user;
//     },
//     setToken(state, token){
//       state.token= token;
//     },
//   },
//   actions:{},
//   getters:{
//     isLoggedIn(state){
//       return !!state.token;
//     },
//   },
//
//   plugins: [createPersistedState()],
// })

export default store;
