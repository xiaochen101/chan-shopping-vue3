<script setup>
import { computed, defineModel } from 'vue'

// const props = defineProps({
//   modelValue: {
//     type: Number,
//     default: 1
//   }
// })

// const emit = defineEmits(['update:modelValue'])

// const handleSub = () => {
//   emit('update:modelValue', Math.max(props.modelValue - 1, 1))
// }
// const handleAdd = () => {
//   emit('update:modelValue', props.modelValue + 1)
// }
// const handleInputChange = (e) => {
//   const inputNum = +e.target.value
//   const finalNum = isNaN(inputNum) || inputNum < 1 ? props.modelValue : inputNum
//   emit('update:modelValue', finalNum)
// }

// const isInputMinvalue = computed(() => {
//   return props.modelValue === 1
// })

const countBoxNum = defineModel({
  type: Number,
  default: 1
})

const handleSub = () => {
  countBoxNum.value = Math.max(countBoxNum.value - 1, 1)
}

const handleAdd = () => {
  countBoxNum.value += 1
}

const handleInputChange = (e) => {
  const inputNum = +e.target.value
  const finalNum = isNaN(inputNum) || inputNum < 1 ? countBoxNum.value : inputNum
  countBoxNum.value = finalNum
}
const isInputMinvalue = computed(() => {
  return countBoxNum.value === 1
})
</script>
<template>
  <div class="btn">
    <button class="sub" @click="handleSub" :class="{ minInputValueActive: isInputMinvalue }">
      -
    </button>
    <!-- <input type="text" :value="props.modelValue" @change="handleInputChange" /> -->
    <input type="text" :value="countBoxNum" @change="handleInputChange" />
    <button class="adds" @click="handleAdd">+</button>
  </div>
</template>
<style lang="less" scoped>
.btn {
  display: flex;
  align-items: center;
  button {
    width: 44px;
    height: 37px;
    background-color: #f2f3f5;
    font-size: 26px;
    color: #323233;
    text-align: center;
    line-height: 37px;
    border: none;
  }
  .minInputValueActive {
    color: #c8c9cc !important;
    background: #f7f8fa !important;
  }
  input {
    border: none;
    margin: 0 7px;
    width: 59px;
    height: 37px;
    text-align: center;
    line-height: 37px;
    background-color: #f2f3f5;
  }
}
</style>
