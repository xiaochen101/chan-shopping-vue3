<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
<template>
  <div class="coupons">
    <van-nav-bar fixed title="我的优惠券" left-arrow @click-left="router.go(-1)" />
    <van-empty description="功能还在开发中，暂无数据" />
  </div>
</template>
<style></style>
