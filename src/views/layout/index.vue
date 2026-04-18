<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
defineOptions({
  name: 'layoutIndex'
})
const active = ref(0)

const routeTabMap = {
  '/home': 0,
  '/category': 1,
  '/cart': 2,
  '/user': 3
}
const route = useRoute()
active.value = routeTabMap[route.path] || 0

watch(
  () => route.path,
  (newPath) => {
    active.value = routeTabMap[newPath] || 0
  }
)
</script>

<template>
  <!-- 二级路由出口 -->
  <router-view></router-view>
  <van-tabbar active-color="#fa2209" inactive-color="#000" v-model="active">
    <van-tabbar-item to="/home" icon="wap-home-o">首页</van-tabbar-item>
    <van-tabbar-item to="/category" icon="apps-o">分类页</van-tabbar-item>
    <van-tabbar-item to="/cart" icon="shopping-cart-o">购物车</van-tabbar-item>
    <van-tabbar-item to="/user" icon="user-o">我的</van-tabbar-item>
  </van-tabbar>
</template>

<style scoped lang="less"></style>
