<script setup>
import { getIndexList } from '@/api/layout'
import { getCategoryChild } from '@/api/category'
import { useRoute, useRouter } from 'vue-router'
import { ref } from 'vue'
defineOptions({ name: 'CategoryIndex' })
const active = ref(0)
const items = ref([])
const categoryItem = ref([])
const category_id = ref('')
const categoryChildItem = ref([])
const route = useRoute()
const router = useRouter()

const getIndexData = async () => {
  const { item } = await getIndexList()

  categoryItem.value = item[2].data
  items.value = categoryItem.value.map((item) => {
    return { text: item.text }
  })
  if (categoryItem.value.length > 0) {
    let index = 0
    for (let i = 0; i < items.value.length; i++) {
      if (route.query.cateName === items.value[i].text) {
        index = i
      }
    }
    onload(index)
  }
}
getIndexData()

const onload = async (index) => {
  active.value = index
  category_id.value = categoryItem.value[index].id
  const res = await getCategoryChild({
    category_id: category_id.value
  })
  categoryChildItem.value = res.data
}

const handelData = (text) => {
  router.push(`/searchlist?search=${text}`)
}
</script>

<template>
  <div class="category">
    <van-nav-bar title="全部分类" fixed />
    <!-- 搜索框 -->
    <van-search
      readonly
      shape="round"
      background="#f1f1f2"
      placeholder="请输入搜索关键词"
      @click="router.push('/search')"
    />
    <van-tree-select
      height="525"
      :items="items"
      v-model:main-active-index="active"
      @click-nav="onload"
    >
      <template #content>
        <van-empty description="暂无商品" v-if="categoryChildItem.length === 0" />
        <van-grid :column-num="3">
          <van-grid-item
            v-for="item in categoryChildItem"
            :key="item.id"
            :icon="item.link"
            :text="item.text"
            @click="handelData(item.text)"
          />
        </van-grid>
      </template>
    </van-tree-select>
  </div>
</template>

<style scoped lang="less">
.category {
  padding-top: 46px;
}
:deep(.van-search) {
  background: #fff !important;
}
:deep(.van-tree-select__nav-item) {
  padding: 0;
}
:deep(.van-sidebar-item) {
  text-align: center;
  height: 60px;
  line-height: 60px;
  font-size: 16px;
  font-weight: 500;
}
:deep(.van-grid-item__content--center) {
  height: 127px;
  padding: 0;
  img {
    width: 60px;
    height: 60px;
  }
  .van-grid-item__text {
    margin-top: 10px;
    font-size: 16px;
    color: #000;
  }
}
:deep([class*='van-hairline']::after) {
  border: none;
}
:deep(.van-sidebar-item--select:before) {
  background-color: #fa2209 !important;
}
</style>
