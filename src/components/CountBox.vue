<template>
  <div class="countBox">
    <button @click="changeSub" class="minus">-</button>
    <input :value="value" @change="handleChang" class="inp" type="text">
    <button @click="changeAdd" class="add">+</button>
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: Number,
      default: 1
    }
  },
  methods: {
    changeSub () {
      if (this.value <= 1) return
      this.$emit('input', this.value - 1)
    },
    changeAdd () {
      this.$emit('input', this.value + 1)
    },
    handleChang (e) {
      // console.log(e.target.value)
      const num = +e.target.value
      if (isNaN(num) || num < 1) {
        e.target.value = this.value
        return
      }
      this.$emit('input', num)
    }
  }
}
</script>

<style lang="less" scoped>
.countBox{
  width: 110px;
  display: flex;
  .add , .minus{
    width:30px;
    height:30px;
    outline: none;
    border: none;
    margin: 0 5px;
    background-color: #efefef;
  }
  .inp{
    width:40px;
    height:30px;
    outline: none;
    border: none;
    background-color: #efefef;
    text-align: center;
  }
}
</style>
