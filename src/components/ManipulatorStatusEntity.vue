<template>

  <!-- <section class="section" style="height: 5px;"></section> -->
  <div class="columns" style="margin-top: 5px;">
    <div class="column">
      <div class="message-h" style="font-size: 44px;">
        <p>Status</p>
      </div>
      <div class="div-h" 
        style="font-size: 34px; line-height: 200px;padding-bottom: 38px;">
        {{ autocalling_state }}
      </div>

      <div class="control">
        <button class="button is-rounded is-large" @click="updateAcallStatus()">
          <span class="is-silver reg-text">Refresh data</span>
          <span class="icon is-large">
            <i class="fa-solid fa-rotate-right" style="color: #006666;"></i>
          </span>
        </button>
      </div>
    </div>
    <div class="column">
      <div class="message-h" style="font-size: 44px;">
        <p>Overview</p>
      </div>
      <div class="has-text-left">
        <div class="block reg-text" style="font-size: 28px;">
          <span>State</span>: <span :class="have_errors? 'is-error' : 'perfect-blue'">{{ reaction_to_state }}</span>
        </div>
          <hr>
        <div class="block reg-text" style="font-size: 24px;">
          <!-- <span style="text-decoration: underline;">Description</span>: работает в неположенное время -->
          <span style="font-size: 28px;">Description</span>:
          <div class="content">
            <ul>
              <li><span>Have permission to call</span>: 
                <span :class ="descript.have_permission ? 'perfect-blue' : 'is-error'"> {{ descript.have_permission }} </span></li>
              <li><span>Have data to proceed</span>: 
                <span :class ="descript.have_data_to_proceed ? 'perfect-blue' : 'is-error'"> {{ descript.have_data_to_proceed }} </span></li>
              <li><span>Is time proper</span>: 
                <span :class ="descript.is_time_proper ? 'perfect-blue' : 'is-error'"> {{ descript.is_time_proper }} </span></li>
            </ul>
          </div>
        </div>
          <hr>
        <div class="block reg-text" style="font-size: 28px;">
          <span>Possible issue</span>: {{ possible_issue }}
        </div>
          <hr>
        <div class="block reg-text" style="font-size: 28px;">
          <span>Timestamp</span>: <span>{{ ts }}</span>
        </div>
      </div>
    </div>
  </div> 

</template>


<script>

import axios from 'axios';
import { mapState } from 'vuex';

const https = require('https');
const agent = new https.Agent({rejectUnauthorized: false,});


export default {
  name: 'StatusEntity',

  data(){
    return {
      autocalling_state: '',
      reaction_to_state: '',
      descript: {
        have_permission: false,
        have_data_to_proceed: false,
        is_time_proper: false
      },
      possible_issue: '',
      ts: null,
      have_errors: false,
      axios_config : {},
    };
  },
  created(){
    this.setupAxiosConfig();
  },
  mounted(){
    this.updateAcallStatus();
  },
  computed:{
    ...mapState('conf',{
      acall_routes: state => state.conf.services.acall.routes,
      acall_port: state => state.conf.services.acall.port,
      acall_host: state => state.conf.services.acall.host

    }),
    ...mapState('auth', {
      acall_token: state => state.token,
    }),

  },
  methods: {

    setupAxiosConfig(){
      const route = this.acall_routes.autocalling_status;

      this.axios_config.method = route.method.toUpperCase();
      this.axios_config.headers = {
        'Authorization' : `Bearer ${this.acall_token}`
      };
      this.axios_config.url = `${route.baseURL}/${route.name}`;

      if (process.env.VUE_APP_BUILDING_ON === 'remote'){
        this.axios_config.baseURL = 'https://';
        this.axios_config.httpsAgent = agent;
      }
      else{
        this.axios_config.baseURL = 'http://';
      }
      this.axios_config.baseURL+= `${this.acall_host}:${this.acall_port}`;
    },
    updateAcallStatus(){

      axios(this.axios_config).then((resp) =>{

        const { status, error, reaction, description, issue } = resp.data;
        this.have_errors = error;
        this.autocalling_state = status;
        this.reaction_to_state = reaction;
        this.descript = description;
        this.possible_issue = issue;
        this.ts = (new Date(Date.now())).toLocaleString();
      }).catch((e)=>{
        this.have_errors = true;
        this.description = e;
        alert(e);
      });
    }
  },

}
</script>

<style scoped>

.is-error {

  color: #CA3232;
}

.is-fine {
  color: #99ff99;
}
.is-silver {
  color : #AAA9AD;
}
.perfect-blue{
  color: #006666;
}

.reg-text {
  color : #AAA9AD;
  font-family: 'Times New Roman', Times, serif;
  font-weight: 400;
  padding: 10px;
  letter-spacing: 1px;
}

.title-h {
  color: #FFF;
  font-size: 64px;
  font: Helvetica;
  text-transform: uppercase;
  padding: 10px;
  letter-spacing: 1px;
}

.div-h {
  color: #AAA9AD;
  font-family: 'Times New Roman', Times, serif;
  font-weight: 400;
  padding: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}


.message-h {
  color: #AAA9AD;
  font-family: georgia,serif;
  font-weight: 400;
  height: 60px;
  letter-spacing: 1px;
  border-bottom: 1px solid;
  margin-bottom: 20px;
  border-color:  #AAA9AD;

}
</style>
