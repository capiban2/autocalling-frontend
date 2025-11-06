<template>
  <div class="column">
    <div class="box">
        <!-- <p>{{ item.heading }}</p> -->
        <!-- <p>{{ item.id }}</p> -->
      <div class="control">
       <div class="message-h has-text-centered">
         <p>{{ item.heading }}</p>
       </div>
       <div class="has-text-centered">
         <p style="font-size: 25px;">{{ item.lines_count }}</p>
       </div>
     </div>
    </div>
    <!-- <article class="message is-medium has-text-centered"> -->
    <!--   <div class="message-header message-h has-text-centered" style="height: 100px;"> -->
    <!--     <p>{{ item.heading }}</p> -->
    <!--   </div> -->
    <!--   <div class="message-body has-text-centered" style="font-size: 25px;"> -->
    <!--     25 -->
    <!--   </div> -->
    <!-- </article> -->
  </div>
</template>

<script>

// import { mapState, mapGetters, mapMutations } from 'vuex';

export default {
  name: 'MessageEntity',
  props: ['item'],


}
</script>
  <!-- &:hover { -->
  <!--   width: 100px; -->
  <!--   height: 100px; -->
  <!---->
  <!---->
  <!-- } -->
<style lang="scss" scoped>

.title-h {
  color: #FFF;
  font-size: 64px;
  font: Helvetica;
  text-transform: uppercase;
  padding: 10px;
  letter-spacing: 1px;
}

.message-h {
  color: #AAA9AD;
  font-size: 32px;
  font-family: georgia,serif;
  font-weight: 400;
  height: 100px;
  padding: 10px;
  letter-spacing: 1px;
  border-bottom: 1px solid;
  margin-bottom: 20px;
  border-color:  #AAA9AD;

}
</style>
