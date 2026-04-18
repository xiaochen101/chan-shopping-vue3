<script setup>
import { ref } from 'vue'
import { getIndexList } from '@/api/layout'
import { useRouter } from 'vue-router'
import GoodsItem from '@/components/GoodsItem.vue'
defineOptions({ name: 'HomeIndex' })

const images = ref([]) // 轮播图
const context = ref('') // 通知公告
const categoryItem = ref([]) // 分类
const mainvenueImg = ref('') // 主会场
const GoodsItems = ref([]) // 好物推荐

const router = useRouter()

const getIndexData = async () => {
  const { item } = await getIndexList()
  const linkList = item[0].data.map((item) => item.link)
  images.value = linkList.slice(0, 4)
  context.value = item[1].data[0].context
  categoryItem.value = item[2].data.slice(0, 10)
  mainvenueImg.value = item[3].data[0].link
  const goodsItem = item[4].data.filter((item) => {
    return item.is_goods
  })
  GoodsItems.value = goodsItem
}
getIndexData()
const categoryData = (text) => {
  router.push({
    path: '/category',
    query: {
      cateName: text
    }
  })
}
</script>

<template>
  <div class="home" v-if="images.length">
    <van-nav-bar class="nav-bar" title="个人学习项目（模拟商城）" fixed />
    <van-search
      shape="round"
      background="rgb(254 254 254 / 96%)"
      placeholder="请输入搜索关键词"
      @click="router.push('/search')"
    />
    <!-- 轮播图 -->
    <van-swipe class="my-swipe" :autoplay="2000" lazy-render indicator-color="white">
      <van-swipe-item v-for="(image, index) in images" :key="index">
        <img :src="image" />
      </van-swipe-item>
    </van-swipe>
    <!-- 公告 -->
    <van-notice-bar left-icon="volume-o" :text="context" />
    <!-- 分类 -->
    <van-grid :column-num="5">
      <van-grid-item
        v-for="item in categoryItem"
        :key="item.id"
        :icon="item.link"
        :text="item.text"
        @click="categoryData(item.text)"
      />
    </van-grid>
    <!-- 主会场 -->
    <div class="main">
      <img :src="mainvenueImg" alt="" />
    </div>
    <!-- 好物推荐 -->
    <div class="goods">
      <p class="goods-title">—— 好物推荐 ——</p>
      <div class="goods-list">
        <GoodsItem v-for="item in GoodsItems" :key="item.id" :GoodsItems="item"></GoodsItem>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.home {
  padding-top: 46px;
  padding-bottom: 50px;
  height: 100%;
  overflow: auto;
  background-color: #f5f5f5;
}

// 替换 ::v-deep 为 :deep()
:deep(.my-swipe .van-swipe-item) {
  color: #fff;
  font-size: 20px;
  line-height: 150px;
  text-align: center;
  background-color: #00b6ed;
}
:deep(.van-grid-item__text) {
  color: #000 !important;
  font-size: 14px !important;
  font-weight: 500;
}

// 主会场
.main img {
  display: block;
  width: 100%;
  height: 118px;
}

:deep(.goods .goods-title) {
  font-size: 18px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background-color: #fff;
}
:deep(.van-swipe-item) {
  width: 100%;
  height: 184px !important;
}
:deep(.van-swipe-item img) {
  width: 100%;
  height: 184px;
}
:deep(.van-icon__image) {
  border-radius: 25%;
}
:deep(.van-card__title) {
  font-size: 14px;
  color: #000;
}
:deep(.van-notice-bar) {
  background-color: #fff !important;
}
</style>
