<template>
  <nav class="breadcrumb" aria-label="breadcrumbs">
    <ul>
      <li ><RouterLink to="/main-page" style="color: #006666;">MainPage</RouterLink></li>
      <li class="is-active"><a href="#" aria-current="page" style="color: #006666;">Statistics</a></li>
    </ul>
  </nav>
  <div>
    <h1 class="title-h">Статистика</h1>
  </div>

  <div class="box" style="margin-left: 150px;margin-right: 150px;">
    <div class="fixed-grid has-5-cols">
      <div class="grid is-row-gap-4.5">
        <div class="cell is-col-start-2 cell-class message-h right-border" style="font-size: 32px;">Совершено звонков</div>
        <div class="cell cell-class message-h left-border right-border" style="font-size: 32px;">Успешных</div>
        <div class="cell cell-class message-h left-border right-border" style="font-size: 32px;">Неуспешных</div>
        <div class="cell cell-class message-h left-border" style="font-size: 32px;">Битых</div>
        <div class="cell cell-class message-h right-border" style="font-size: 32px;">За последний час</div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[0] }} </div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[1] }} </div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[2] }} </div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[3] }} </div>
        <div class="cell cell-class message-h right-border" style="font-size: 32px;">За текущий день</div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[4] }} </div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[5] }} </div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[6] }} </div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ cells[7] }} </div>
        <div class="cell is-col-span-4"></div>
        <div class="cell is-col-span-2 is-row-span-2" style="justify-content: center; display: flex;align-items: center;">
          <!-- <div class="control"> -->
            <button class="button is-rounded is-large" @click="updateStatistics()">
              <span class="is-silver reg-text" style="font-size: 28px;">Обновить данные</span>
              <span class="icon is-large">
                <i class="fa-solid fa-rotate-right" style="color: #006666;"></i>
              </span>
            </button>
          <!-- </div> -->
        </div>
        <div class="cell cell-class message-h" style="font-size: 32px;">Актуально на</div>
        <div class="cell is-col-span-2"></div>
        <div class="cell reg-text" style="font-size: 32px;"> {{ ts }} </div>


      </div>
    </div>
  </div>

</template>

<script>

import axios from 'axios';
import { mapState } from 'vuex';

export default {
  name: 'StatisticsEntity',
  data() {
    return {
      cells : [null,null,null,null,null,null,null,null],
      ts: null
    }
  },
  mounted(){
    this.updateStatistics();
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
  methods: {
    updateStatistics(){
      const route = this.acall_routes.calling_statistics;
      // alert(`http://${this.acall_host}:${this.acall_port}`);
      // alert(route.name);
      // alert(route.method.toUpperCase());
      // alert(`${route.baseURL}/${route.name}`);
      axios({
        method: route.method.toUpperCase(),
        baseURL: `http://${this.acall_host}:${this.acall_port}`,
        url: `${route.baseURL}/${route.name}`,
        headers: {
          'Authorization': `Bearer ${this.acall_token}`
        }
      }).then((resp) =>{
          const { stats } = resp.data;
          for(let i =0; i< 8; ++i)
          {this.cells[i] = stats[i];}
          this.ts = (new Date(Date.now())).toLocaleString();
      }).catch((e) =>{
          for(let i =0; i< 8; ++i)
          {this.cells[i] = e;}
          this.ts = (new Date(Date.now())).toLocaleString();
      });
    }
  }
}
</script>

<style lang="scss" scoped>

.cell-class {
  line-height: 75px;
  margin-bottom: -50px;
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

.left-border {
  border-left: 1px solid;
  border-color:  #AAA9AD;

}

.right-border {
  border-right: 1px solid;
  border-color:  #AAA9AD;

}

.message-h {
  color: #AAA9AD;
  font-family: georgia,serif;
  font-weight: 400;
  letter-spacing: 1px;
  border-bottom: 1px solid;
  margin-bottom: 20px;
  border-color:  #AAA9AD;



}
</style>
  <!-- height: 60px; -->
