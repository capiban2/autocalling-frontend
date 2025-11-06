<template>
  <!-- <HelloWorld msg="<Blank>"/> -->
    <!-- <LinesConfiguration /> -->
  <main>
  <RouterView></RouterView>
  </main>


</template>

<script>

// import MainPage from './components/MainPage.vue';
// import EntityBanner from './components/EntityBanner.vue';
// import HelloWorld from './components/HelloWorld.vue'

import { mapGetters } from 'vuex';

export default {
  name: 'App',
  components: {
  },
  computed: {
    ...mapGetters(["isLoggedIn"]),
  },
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;

}
.image {
  fill: #2c3e50;
}
</style>
