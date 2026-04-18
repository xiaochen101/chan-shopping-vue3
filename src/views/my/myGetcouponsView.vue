<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
<template>
  <div class="getcoupons">
    <van-nav-bar fixed title="领券中心" left-arrow @click-left="router.go(-1)" />
    <van-empty description="功能还在开发中，暂无数据" />
  </div>
</template>

<style></style>
