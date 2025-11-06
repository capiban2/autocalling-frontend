<template>
  <!-- <section class="section is-small" v-if="menuIsHidden"> -->
  <!-- </section> -->
  <div v-if="!menuIsHidden" style="height: 208px;">
    <p class="buttons" style="padding-top: 75px;">
    <button @click="toggleMenu" class="button is-left">
      <span>Open</span>
      <!-- <span v-else>Close</span> -->
      <span class="icon is-small">
        <i class="fa-solid fa-bars"></i>
      </span>

    </button>
    </p>
  </div>
<div class="field is-grouped" v-if="menuIsHidden">

  <aside class="menu menu-class">
    <h3 class="menu-label has-text-left text-class">Компоненты</h3>
    <ul class="menu-list" style="font-size: 16px;">
      <RouterLink to="/lines-configuration">
      <li><a href="#">
                <span class="icon is-small">
                    <i class="fa-solid fa-sliders"></i>
                </span>
                <span style="padding-left: 10px;">Конфигурация линий</span>

        </a></li>
      </RouterLink>
      <RouterLink to="/control-unit">
      <li><a href="#">
                <span class="icon is-small">
                    <i class="fa-solid fa-wrench"></i>
                </span>
                <span style="padding-left: 10px;">Управление обзвоном</span>
          </a></li>
      </RouterLink>
      <RouterLink to="/statistics">
      <li><a href="#">
                  <span class="icon is-small">
                    <i class="fa-solid fa-chart-column"></i>
                  </span>
                  <span style="padding-left: 10px;">Статистика</span>
        </a></li>
      </RouterLink>
    </ul>
  </aside>

<p class="buttons">
    <button @click="toggleMenu" class="button">
      <!-- <span v-if="menuIsHidden">Open</span> -->
      <span>Close</span>
      <span class="icon is-small">
        <i class="fa-solid fa-bars"></i>
      </span>

    </button>
    </p>

  </div>
    <div class="is-centered">
  <figure class="image is-128x128 is-inline-block">
    <img class="is-rounded" src="../assets/logo.jpg" alt="Logo"/>
  </figure>
  </div>
  <section class="is-large">
  <h1 class="title_h">
    Система управления и мониторинга
  </h1>

  </section>

  
  <!-- <div class="entity-banner has-text-white has-text-centered">Конфигурация линий</div> -->
  <!-- </div> -->
</template>

<script>
export default {
  name: 'MainPage',
  data: () =>{
    return {
      menuIsHidden : true,
    }
  },
  methods: {
    toggleMenu(){
      this.menuIsHidden = !this.menuIsHidden;
    },
  },
}

</script>

<style lang="scss" scoped>
.title_h {
  color: #FFF;
  font-size: 64px;
  font: Helvetica;
  text-transform: uppercase;
  padding: 10px;
  letter-spacing: 1px;
}
.menu-class {
  width:300px;
  
}
.text-class {
  padding-left: 10px;
  font-size: 16px;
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
