<template>
  <section class="section is-medium"></section>
  <div class="container container-style">
  <h1 class="title has-text-centered">Login</h1>
  <form @submit.prevent="submit">
    <div class="field">
      <p class="control has-icons-left">
        <input 
        v-model="userdata.username" 
        type="text"
        class="input"
        :class="invalidInput ? 'is-danger' : ''"
        placeholder="Username"
        />
        <span class="icon is-small is-left">
          <i class="fa-solid fa-user"></i>
        </span>
      </p>
    </div>
    <div class="field">
      <p class="control has-icons-left has-icons-right password_input">
        <input 
        v-model="userdata.password" 
        :type="showPass ? 'text' : 'password'"
        class="input"
        placeholder="Password"
        id="password_input"
        :class="invalidInput ? 'is-danger' : ''"
        />
        <span class="icon is-small is-left">
          <i class="fa-solid fa-lock"></i>
        </span>
          <span @click="togglePass" class="icon is-small is-right toggle-pass" style="pointer-events: all;
            cursor: pointer;">
            <i :class="showPass ? 'fa-eye-slash' : 'fa-eye'" class="fa-solid"></i>
          </span>
      </p>
    </div>

    <div class="field is-grouped" style="padding: 5px;">
      <div class="control">
          <div class="error-block" :class="!invalidInput? 'is-invisible' : ''" >
        <span class="icon is-small">
          <i class="fa-solid fa-circle-exclamation"></i>
        </span>
        <span style="padding: 10px;">Неверные данные</span>
      </div>

    </div>
    <!-- <div class="field is-grouped"> -->
    <!--   <div class="control"> -->
    <!--     <div class="error-block" :class="!invalidInput? 'is-hidden' : ''"> -->
    <!--     </div> -->
    <!---->
    <!--   </div> -->
    <!-- </div> -->
    </div>
    <div>
      <button class="button" type="submit">
        <span class="icon is-medium">
          <i class="fa-solid fa-check"></i>
        </span>
        <span>Submit</span>
      </button>
    </div>
  </form>
</div>

</template>
<!-- <script setup -->
<!--   src="https://code.jquery.com/jquery-3.7.1.slim.js" -->
<!--   integrity="sha256-UgvvN8vBkgO0luPSUl2s8TIlOSYRoGFAX4jlCIm9Adc=" -->
<!--   crossorigin="anonymous"></script> -->
<!-- <script setup> -->
<!---->
<!-- </script> -->
<script>


// import $ from 'jquery';

// $( "#app .toggle_pass" ).on( "click",  function( event ){
//   $( this ).toggleClass("fa-eye fa-eye-slash");
//   $( event.target ).toggleClass("fa-eye fa-eye-slash")
//   var input = $("#app .password_input");
//   if(input.attr("type") == "password"){
//     input.attr("type","text");
//   }
//   else{
//     input.attr("type","password");
//   }
// });
// function watchPass(){
//
// }
import { mapMutations, mapState } from 'vuex';
import axios from 'axios';
// import { useLogger } from 'vue-logger-plugin';
// import router from '@/router';

// axios.interceptors.response.use(
//     response => {
//         return Promise.resolve(response);
//     },
//     error => {
//         const { status, data } = error.response;
//         console.log(data); 
//         if (status === 404 || status === 403) {
//             router.push("/not-found");
//         }
//         return Promise.reject(error);
//     }
// );
// import  fetch  from 'node-fetch';

axios.interceptors.response.use(
  (response) =>{
    return response;
  },
  error =>{
    return Promise.reject(error);
  }
);
export default {
  name: "AuthEntity",
  data: () =>{
    return {
      userdata: {
      username: "",
      password: ""
      },
      showPass: false,
      invalidInput: false,
    };
  },
  computed: {
    ...mapState(['auth']),
    ...mapState('conf',{
      acall_routes: state => state.conf.services.acall.routes,
      acall_port: state => state.conf.services.acall.port,
      acall_host: state => state.conf.services.acall.host
    }),
  },
  methods :{
    ...mapMutations('auth',["setUser", "setToken"]),
    togglePass(){
      this.showPass = !this.showPass;
    },
    reactToInvalidInput(){
      this.invalidInput = true;
      this.userdata.username = "";
      this.userdata.password = "";
    },
    submit (e){
      console.log('login is start');
      e.preventDefault();
      const baseurl = this.acall_routes.login.baseURL;
      const urlname = this.acall_routes.login.name;
      const httpmethod = this.acall_routes.login.method;
       axios({
        method: httpmethod.toUpperCase(),
        headers: {
          'Content-Type' : 'application/json',
        },
        url: `${baseurl}/${urlname}`,
        baseURL: `http://${this.acall_host}:${this.acall_port}`,
        params: {
          username: this.userdata.username,
          password: this.userdata.password
        },
      }).then((resp) =>{
        this.setUser(resp.data.user.username);
        this.setToken(resp.data.token);
        this.$router.push("/main-page");
      }).catch((e)=>{
          alert(e);
        this.reactToInvalidInput();
      console.log(e);
      });

    },
  },
};

</script>

<style lang="css">


.container-style {
  max-width: 700px;
  width: 500px;
}

.error-block {
  color: #CA3232;
  font-size: 20px;
  font-family: georgia, serif;
  
}
</style>
