<template>
  <div>
    <div class="control">
      <div class="message-h has-text-centered">
         <p>Частота обновления</p>
      </div>
      <div class="has-text-centered">
         <p style="font-size: 25px;">{{ freq_currentFrequency }}с</p>
      </div>
    </div>
    <section class="section is-small"></section>

    <div class="field has-addons">
      <div class="control">
        <div class="select is-rounded is-medium">
          <select v-model="freqMutationSign">
            <option>+</option>
            <option>-</option>
          </select>
        </div>
      </div>
      <p class="control">
        <input
          v-model="demandedFrequencyDelta"
          type="text"
          class="input is-small"
          <!-- :class="invalidInput ? 'is-danger' : ''" -->
          placeholder="Frequency delta"
          <!-- size="100" -->
          />
      </p>
      <p class="control">
        <button class="button is-rounded is-small" type="submit" @click="changeFrequency()">
          <span class="icon is-small">
            <i class="fa-solid fa-check is-silver"></i>
          </span>
        </button>
      </p>
    </div>
  </div>
</template>

<script>

import { mapState, mapGetters, mapMutations } from 'vuex';

export default {
  name: 'UpdateFrequency',
  data (){
    return {
      demandedFrequencyDelta : 0,
      freqMutationSign : '+',
      invalidInput: false,
    }
  },
  computed: {
    ...mapState('freq',{
      freq_currentFrequency: state => state.current_frequency
    })
  },
  methods: {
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
      this.store_setFrequency(actual_delta);
    },
  },
}
</script>

<style lang="scss" scoped>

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
