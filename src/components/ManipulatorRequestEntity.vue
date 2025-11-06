<template>
  <div>
    <div class="message-h" style="font-size: 44px;">
      <p>Requests</p>
    </div>

    <div class="has-text-left">
      <div class="block reg-text" style="font-size: 24px;">
        <span>Last request</span>: {{ request_name }}
      </div>
      <hr>
      <div class="block reg-text" style="font-size: 24px;">
        <span>Result</span>: <span :class="have_errors? 'is-error' : 'perfect-blue'">{{ request_res }}</span>
      </div>
      <hr>
      <div class="block reg-text" style="font-size: 24px;">
        <span>Description</span>: {{ request_desc }}
      </div>
      <hr>
      <div class="block reg-text" style="font-size: 24px;">
        <span>Timestamp</span>: <span>{{ request_ts }}</span>
      </div>
    </div>
    <hr>
    <div style="padding-bottom: 20px;">
      <button class="button is-rounded is-large" style="width: 300px;" @click="requestStart()">
        <span class="is-silver reg-text">Start</span>
        <span class="icon is-large">
          <i class="fa-solid fa-play perfect-blue"></i>
        </span>
      </button>
      <div class="divider" style="width: 120px;"/>
      <button class="button is-rounded is-large" style="width: 300px;" @click="requestPermit()">
        <span class="is-silver reg-text">Permit</span>
        <span class="icon is-large">
          <i class="fa-solid fa-check perfect-blue"></i>
        </span>
      </button>
    </div>

    <div>
      <button class="button is-rounded is-large" style="width: 300px;" @click="requestStop()">
        <span class="is-silver reg-text">Stop</span>
        <span class="icon is-large">
          <i class="fa-solid fa-stop is-error"></i>
        </span>
      </button>

      <div class="divider" style="width: 120px;"/>
      <button class="button is-rounded is-large" style="width: 300px;" @click="requestForbid()">
        <span class="is-silver reg-text">Forbid</span>
        <span class="icon is-large">
          <i class="fa-solid fa-ban is-error"></i>
        </span>
      </button>

    </div>
  </div>
</template>




<!-- <script lang="ts"> -->
<script lang="js">
import axios from 'axios';
import { mapState } from 'vuex';
// import { defineComponent } from 'vue';

// interface Route {
//   baseURL: string;
//   name: string;
//   method: string;
// };

export default {
  name: 'RequestEntity',
  data() {
    return {
      request_name: 'Not stated',
      request_res: '',
      request_desc: '',
      request_ts: null,
      have_errors: false

    }
  },
  computed: {

    ...mapState('conf',{
      acall_routes: state => state.conf.services.acall.routes,
      acall_port: state => state.conf.services.acall.port,
      acall_host: state => state.conf.services.acall.host

    }),
    ...mapState('auth', {
      acall_token: state => state.token,
    }),
  },
  mounted(){
  },
  methods: {

    requestHandler(request_name, route){

      axios({
       method: route.method.toUpperCase(),
        baseURL: `http://${this.acall_host}:${this.acall_port}`,
        url: route.name,
        headers: {
          'Authorization': `Bearer ${this.acall_token}`
        },
      }).then((resp) =>{
        const { result, description} = resp.data;
        this.have_errors = !result;
        this.request_name = request_name;
        this.request_res = result ? 'Success' : 'Failure';
        this.request_desc = description;
        this.request_ts = (new Date(Date.now())).toLocaleString();
      }).catch((e)=>{
        alert(e)
        this.have_errors = true;
        this.request_name = request_name;
        this.request_res = `Internal Error`;
        this.request_desc = e;
        this.request_ts = (new Date(Date.now())).toLocaleString();
      });

    },
    requestPermit(){
      const route = this.acall_routes.autocalling_permit;
      this.requestHandler('Permit', route);
    },
    requestForbid(){
      const route = this.acall_routes.autocalling_forbid;
      this.requestHandler('Forbid',route);
    },
    requestStart(){
      const route = this.acall_routes.autocalling_start;
      this.requestHandler('Start',route);
    },
    requestStop(){
      const route = this.acall_routes.autocalling_stop;
      this.requestHandler('Stop',route);
    },
  },

}
</script>

<style lang="css" scoped>
.is-error {

  color: #CA3232;
}
.perfect-blue{
  color: #006666;
}

.is-fine {
  color: #99ff99;
}
.is-silver {
  color : #AAA9AD;
}

.divider{
    height:auto;
    display:inline-block;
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
