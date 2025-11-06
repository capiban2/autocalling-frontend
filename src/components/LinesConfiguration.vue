<template>

  <nav class="breadcrumb" aria-label="breadcrumbs">
    <ul>
      <li><RouterLink to="/main-page" style="color: #006666;">MainPage</RouterLink></li>
      <li class="is-active"><a href="#" aria-current="page" style="color: #006666;">LinesConfiguration</a></li>
    </ul>
  </nav>
  <div>
    <h1 class="title-h" style="padding-right: 315px;">Конфигурация линий</h1>
  </div>
  <section class="section is-small"></section>
  <div class="field is-grouped">
    <div class="box is-right" style="width: 300px;height: 400px; margin-right: -200px; margin-left: 100px;">
      
    <div>
      <div class="control">
        <div class="message-h-new has-text-centered">
           <p>Частота обновления</p>
        </div>
        <div class="has-text-centered">
           <p style="font-size: 25px;">{{ freq_currentFrequency }} с</p>
        </div>
      </div>
      <section class="section is-small"></section>

      <div class="field has-addons">
        <div class="control">
          <div class="select is-rounded is-medium">
            <select v-model="freqMutationSign" class="is-silver">
              <option>+</option>
              <option>-</option>
            </select>
          </div>
        </div>
        <p class="control">
          <input
            v-model="demandedFrequencyDelta"
            type="text"
            class="input is-medium"
            placeholder="Freq"
            />
        </p>
        <div class="control">
          <button class="button is-rounded is-medium" type="submit" @click="changeFrequency()">
            <span class="icon is-medium">
              <i class="fa-solid fa-check is-silver"></i>
            </span>
          </button>
        </div>
      </div>
      </div>
    </div>
<div class="container" style="height: 200px;">
    <!-- <div class="box"> -->
    <div class="columns">
      <MessageEntity v-for="entity in lines_seedData"
        :key="entity.id"
        :item="entity"
      ></MessageEntity>
    </div>
<!-- </div> -->
    <section class="section is-small"></section>
    <!-- <div class="field"> -->
    <!--   <p class="control has-icons-left"> -->
    <!--     <input  -->
    <!--     v-model="demandedLinesDelta"  -->
    <!--     type="text" -->
    <!--     class="input is-medium" -->
    <!--     :class="invalidInput ? 'is-danger' : ''" -->
    <!--     placeholder="Lines count" -->
    <!--     /> -->
    <!--     <span class="icon is-small is-left"> -->
    <!--       <i class="fa-solid fa-plus-minus"></i> -->
    <!--     </span> -->
    <!--   </p> -->
    <!-- </div> -->
          <!-- size="5" -->
          <!-- style="width: 900px;" -->
    <div class="box">
    <div class="block has-text-left">
      <div class="div-h" style="font-size: 24px;">Изменение количества линий</div>
    </div>
    <div class="block">
      <div class="field has-addons">
      <div class="control">
        <div class="select is-rounded is-medium" >
          <select v-model="linesMutationSign" class="is-silver">
            <option>+</option>
            <option>-</option>
          </select>
        </div>
      </div>
      <p class="control">
        <input
          v-model="demandedLinesDelta"
          type="text"
          class="input is-medium"
          :class="invalidInput ? 'is-danger' : ''"
          placeholder="Lines count"
          size="100"
          />
      </p>
      <p class="control">
        <button class="button is-rounded is-medium" type="submit" @click="changeLinesCount()">
          <span class="icon is-medium">
            <i class="fa-solid fa-check is-silver"></i>
          </span>
          <span class="is-silver">Submit</span>
        </button>
      </p>
    </div>
    <div class="field is-grouped" style="padding: 5px;">
      <div class="control">
        <div 
            class="update-block" 
            :class="[!isUpdatedNow? 'is-invisible' : '',invalidInput? 'is-error' : 'is-fine']"
        >
          <span class="icon is-small">
            <i 
              class="fa-solid" 
              :class="invalidInput ? fa-xmark : fa-check"
            ></i>
          </span>
              <span style="padding: 10px;">{{ updateResultMessage }}</span>
        </div>
      </div>

    </div>
    </div>
      <!-- <button class="button" @click="teststate()"></button> -->
  </div>
</div>

  </div>
    <!-- <div class="entity-banner has-text-white has-text-centered">Конфигурация линий</div> -->
  <!-- </div> -->
</template>

<script>
import axios from 'axios';
import MessageEntity from './MessageEntity.vue';
import { mapState, mapGetters, mapMutations } from 'vuex';

export default {
  name: 'LinesConfigurationEntity',
  components: {
    MessageEntity
  },

  data () {
    return {
      demandedLinesDelta: null,
      invalidInput: false,
      linesMutationSign: '+',
      updateResultMessage: '',
      isUpdatedNow: false,
      intervalid: null,
      demandedFrequencyDelta : null,
      freqMutationSign : '+',
      // sharedData: mapState('lines'),
    }
  },
  mounted(){
    this.updateActiveLinesElement();
  },
  unmounted(){
    clearInterval(this.intervalid);
  },
  created(){
    this.getCountLinesFromConfig().then((count)=>{
      // alert(`Count from config :${count}`);
      this.store_setLinesCount({
        new_lines_count: count,
        id: 1
      });
      this.store_setLinesCount({
        new_lines_count: count,
        id: 3
      });

    }).catch((e)=>{
        alert(`ERRORR IN CREATED : ${e}`);
        alert(e);
    });
    // const lines_from_conf = this.getCountLinesFromConfig();
    // this.store_setLinesCount({
    //   new_lines_count: lines_from_conf,
    //   id: 1
    // });
    // this.store_setLinesCount({
    //   new_lines_count: lines_from_conf,
    //   id: 3
    // });
    // alert(this.freq_currentFrequency);

  },
  computed: {
    ...mapState('lines', {
      lines_seedData: state => state.seedData,
      lines_countUpperBorder: state => state.linesCountUpperBorder,
    }),
    ...mapState('auth', {
      auth_token: state=> state.token,
    }),

    ...mapState('freq',{
      freq_currentFrequency: state => state.current_frequency
    }),

    ...mapState('conf',{
      acall_routes: state => state.conf.services.acall.routes,
      acall_port: state => state.conf.services.acall.port,
      acall_host: state => state.conf.services.acall.host
    }),

  },
  methods: {
    ...mapMutations('lines', {
      store_mutateLinesCount: 'mutateLinesCount',
      store_setLinesCount: 'setLinesCount',
    }),
    ...mapGetters('lines', {
      store_getLinesEntity: 'getById',
    }),

    ...mapGetters('freq',{
      store_getFrequency: 'getFrequency'
    }),
    ...mapMutations('freq',{
      store_setFrequency: 'setFrequency'
    }),

    changeFrequency(){
      const new_value = this.freq_currentFrequency + this.demandedFrequencyDelta * 
        ( this.freqMutationSign == '+' ? 1 : -1);
      const actual_delta = Math.max(Math.min((new_value),55),2);
      clearInterval(this.intervalid);
      this.store_setFrequency(actual_delta);
      // alert(this.freq_currentFrequency);
      this.updateActiveLinesElement();
      this.demandedFrequencyDelta = null;
    },
    teststate() {
      this.getCountLinesFromConfig().then((count)=>{
        alert(count);
      }).catch((e)=>{
          alert(e);
      });
      // alert(lines_from_conf);
      // this.lines_seedData.forEach((elem)=>{
      //   for (const property in elem)
      //   {
      //     alert(`${property}: ${elem[property]}`);
      //   }
        // alert(elem);
      // });
      // alert(this.lines_seedData);
    },
    getCountLinesFromConfig() {
      return new Promise((resolve,reject) =>{
        const route = this.acall_routes.lines_count_from_config;
        // alert(route.method.toUpperCase());
        // alert(`${route.baseURL}/${route.name}`);
        // alert(`http://${this.acall_host}:${this.acall_port}`);
        axios({
        method: route.method.toUpperCase(),
        headers:{
          'Authorization' : `Bearer ${this.auth_token}`
        },
        url: `${route.baseURL}/${route.name}`,
        baseURL: `http://${this.acall_host}:${this.acall_port}`,
        }).then((resp) =>{
          resolve(resp.data.count);

        }).catch((e) =>{
            // console.error(e);
          reject(e);
        });

      });
    },

    updateActiveLinesElement(){
      // alert(`Inside updateactive : ${this.freq_currentFrequency}`);
      this.intervalid = setInterval(()=>{
        this.getActualLinesCount().then((act_lines_count) =>{
        // alert(`act_lines_count : ${act_lines_count}`);
        if (act_lines_count === null)
          return;
        this.store_setLinesCount({
          new_lines_count: act_lines_count,
          id: 2
        });
        }).catch((e) =>{
            alert(e);
        });



      },this.freq_currentFrequency * 1000);
      // alert(`INTERVALID : ${this.intervalid}`);
    },

    getActualLinesCount(){
      return new Promise((resolve,reject) =>{
        const route = this.acall_routes.actual_lines_count;
        axios({
          method: route.method.toUpperCase(),
          headers:{
            'Authorization' : `Bearer ${this.auth_token}`
          },
          url: `${route.baseURL}/${route.name}`,
          baseURL: `http://${this.acall_host}:${this.acall_port}`,
        }).then((resp) =>{
          resolve(resp.data.count)

        }).catch((e) =>{
          reject(e);
          // console.error(e);
        })

      });
    },


    reactToInvalidInput(msg, tmout){
      this.updateResultMessage = msg;
      this.isUpdatedNow = true;
      this.invalidInput = true;
      this.demandedLinesDelta = null;
      setTimeout(() =>{
          this.invalidInput = false;
          this.isUpdatedNow = false;
      }, tmout * 1000);

    },
    reactToValidInput(tmout){
      this.updateResultMessage = "Операция выполнена успешно";
      this.demandedLinesDelta = null;
      this.isUpdatedNow = true;
      this.invalidInput = false;
      setTimeout(() =>{
          this.invalidInput = false;
          this.isUpdatedNow = false;
      }, tmout * 1000);
    },
    changeLinesCount(){
      const have_lines_now = this.store_getLinesEntity().find(item => item.id === 3).lines_count;
      // alert(have_lines_now);
      // const have_lines_now = undefined;

      // alert(have_lines_now);
      // alert(`HAVE_LINES_NOW : ${have_lines_now}`);
      if (isNaN(this.demandedLinesDelta)){
        alert('out in isNaN');
        this.reactToInvalidInput("Ввод некорректен", 5);
        return;
      }
      const demandedLinesDeltaInt = Number.parseInt(this.demandedLinesDelta);
      // alert(demandedLinesDeltaInt);
      // alert(this.linesMutationSign);
      // alert(`demandedLinesDeltaInt ${demandedLinesDeltaInt}`);
      if (this.linesMutationSign == '-' &&
          have_lines_now - demandedLinesDeltaInt < 0)
      {
        alert('out in less than zero value');
        const delta = demandedLinesDeltaInt - have_lines_now;
        this.reactToInvalidInput(`Некорректное значение ( На ${delta} меньше порога )`, 8);
        return;
      }

      if (this.linesMutationSign =='+' &&
          have_lines_now + demandedLinesDeltaInt > this.lines_countUpperBorder)
      {
        alert('out in more than upper border');
        const delta = demandedLinesDeltaInt + have_lines_now - this.lines_countUpperBorder;
        this.reactToInvalidInput(`Некорректное значение ( На ${delta} больше порога )`, 8)
        return;
      }
      if (demandedLinesDeltaInt == 0)
      {
        this.reactToInvalidInput(`Некорректное значение`, 3)
        return;
      }
      const result_lines_count = have_lines_now + 
        demandedLinesDeltaInt * (this.linesMutationSign == '+' ? 1 : -1);
      // alert(result_lines_count);
      // alert(`result_lines_count :${result_lines_count}`);
      const route = this.acall_routes.change_lines_count;
      axios({
        method: route.method.toUpperCase(),
        headers:{
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${this.auth_token}`
        },
        url: `${route.baseURL}/${route.name}`,
        baseURL: `http://${this.acall_host}:${this.acall_port}`,
        data: {
          lines_count : result_lines_count
        },
      }).then(()=>{
          this.store_setLinesCount({
            new_lines_count: result_lines_count,
            id: 3
          });
          this.reactToValidInput(5);
          // alert('in success branch');
      }).catch((e) =>{
        this.reactToInvalidInput('Internal Error ' + e, 20);
        // alert('in failure branch');
        alert(e);
      });


    },
  },
}

</script>

<style lang="scss" scoped>

.is-pink {
  color: #A1A4C3;
}
.update-block {
  font-size: 20px;
  font-family: georgia, serif;
  
}
.is-error {

  color: #CA3232;
}

.is-fine {
  color: #99ff99;
}
.is-silver {
  color : #AAA9AD;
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
}
.message-h {
  color: #FFF;
  font-size: 32px;
  font-family: andale mono, monospace;
  font-weight: 100;

  padding: 10px;
  letter-spacing: 1px;
}

.message-h-new {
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
