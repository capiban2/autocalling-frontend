<template>

  <nav class="breadcrumb" aria-label="breadcrumbs">
    <ul>
      <li ><RouterLink to="/main-page" style="color: #006666;">MainPage</RouterLink></li>
      <li class="is-active"><a href="#" aria-current="page" style="color: #006666;">Manipulator</a></li>
    </ul>
  </nav>
  <div>
    <h1 class="title-h">Управление обзвоном</h1>
  </div>
  <!-- <section class="section is-small"></section> -->
  <div class="columns is-8">
    <div class="column is-centered">
      <div class="box" style="margin-left: 200px;">
        <ManipulatorStatusEntity />
       <!--Input status field here  -->
      </div>
    </div>
    <div class="column">
      <div class="box" style="margin-right: 200px;">
        <ManipulatorRequestEntity />
       <!--Input button field here  -->
      </div>
    </div>
  </div>
</template>

<script>
import ManipulatorRequestEntity from './ManipulatorRequestEntity.vue';
import ManipulatorStatusEntity from './ManipulatorStatusEntity.vue';

export default {
  name: 'ManipulatorEntity',
  components: {
    ManipulatorStatusEntity,
    ManipulatorRequestEntity
  },
  data(){
    return {

    };
  },

}
</script>

<style lang="scss" scoped>

.title-h {
  color: #FFF;
  font-size: 64px;
  font: Helvetica;
  text-transform: uppercase;
  padding: 10px;
  letter-spacing: 1px;
}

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
