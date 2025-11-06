<template>
  <div id="entity-banner">
   <div class="columns is-desktop is-5">
    <LinesConfiguration />
    <Manipulator />
    <Statistics />
      <!-- <div class="column is-one-third">Manipulator</div> -->
      <!-- <div class="column is-one-third">Lines Config</div> -->
      <!-- <div class="column is-one-third">Statistics</div> -->
  <!-- <div class="entity column"> -->
  <!--  <div class="entity-banner has-text-white hast-text-centered">Конфигурация</div>  -->
  <!-- </div> -->
  <!-- <div class="entity column"> -->
  <!--  <div class="entity-banner has-text-white hast-text-centered">Манипуляция</div>  -->
  <!-- </div> -->
  <!-- <div class="entity column"> -->
  <!--  <div class="entity-banner has-text-white hast-text-centered">Статистика</div>  -->
  <!-- </div> -->
    </div>
  </div>
</template>

<script>
import LinesConfiguration from './LinesConfiguration.vue';
import Manipulator from './Manipulator.vue';
import Statistics from './Statistics.vue';

export default {
  name: 'EntityContainer',
  components : {
    LinesConfiguration,
    Manipulator,
    Statistics
  }
}
</script>

<style lang="scss" scoped>
.entity {
  background-color: #4A4A4A;
  color: #FFF;
  border-left: 1px solid #8F8F8F;
  border-bottom: 1px solid #8F8F8F;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background: darken(#4A4A4A,3%);
  }

  .entity-banner {
    background-color: #333333;
    color: #FFF;
    padding: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 12px;
    font-weight: 600;
  }

  .day-details {
    padding: 10px;
  }

  &:last-child {
    border-right: 1px solid #8F8F8F;
  }
}
</style>
