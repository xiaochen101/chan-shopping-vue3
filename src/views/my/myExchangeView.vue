<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
<template>
  <div class="myexchange">
    <van-nav-bar fixed title="退换/售后" left-arrow @click-left="router.go(-1)" />
    <van-empty description="功能还在开发中，暂无数据" />
  </div>
</template>

<style></style>
