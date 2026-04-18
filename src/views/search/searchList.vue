<script setup>
import GoodsItem from '@/components/GoodsItem.vue'
import { getGoodsList } from '@/api/search-list'
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
defineOptions({ name: 'ListIndex' })
const list = ref([
  { label: '综合', hasIcon: false },
  { label: '销量', hasIcon: false },
  { label: '价格', hasIcon: true }
])
const currentActive = ref('综合')
const priceSortType = ref('up')
const GoodsItems = ref([])
const currentPage = ref(1)
const loading = ref(false)
const finished = ref(false)
const sortType = ref('default')
const sortOrder = ref('desc') // 排序方向：desc（降序）/asc（升序）

const route = useRoute()
const router = useRouter()

const querySearch = computed(() => {
  return route.query.search
})
const getData = async () => {
  loading.value = true
  try {
    const res = await getGoodsList({
      keywords: querySearch.value,
      page: currentPage.value,
      sort_type: sortType.value,
      sort_order: sortOrder.value
    })
    if (currentPage.value === 1) {
      GoodsItems.value = res.data.map((item) => item.goods)
    } else {
      const newItems = res.data.map((item) => item.goods)
      GoodsItems.value = [...GoodsItems.value, ...newItems]
    }

    finished.value = currentPage.value >= res.total_pages
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

getData()

const resetAndGetData = () => {
  currentPage.value = 1
  finished.value = false
  GoodsItems.value = []
  getData()
}

const changeActive = (label) => {
  currentActive.value = label

  if (label === '综合') {
    sortType.value = 'default'
  } else if (label === '销量') {
    sortType.value = 'sold'
  } else if (label === '价格') {
    priceSortType.value = 'up'
    sortType.value = 'price'
    sortOrder.value = 'desc'
  }
  // 重新加载数据
  resetAndGetData()
}
const handleArrow = (params) => {
  currentActive.value = '价格'

  sortType.value = 'price'
  if (params === 'up') {
    priceSortType.value = 'up'
    sortOrder.value = 'desc' // 向上箭头：价格降序（最高）
  } else {
    priceSortType.value = 'down'
    sortOrder.value = 'asc' // 向下箭头：价格升序（最低）
  }
  resetAndGetData()
}

const onLoad = async () => {
  if (loading.value || finished.value) return
  currentPage.value += 1
  await getData()
}
</script>

<template>
  <div class="search-list">
    <van-nav-bar fixed title="商品列表" left-arrow @click-left="router.go(-1)" />
    <van-search
      :model-value="querySearch"
      placeholder="请输入搜索关键词"
      shape="round"
      readonly
      @click="router.push('/search')"
    />
    <div class="sort-btns">
      <div
        class="sort-item"
        v-for="item in list"
        :key="item.label"
        :class="{ active: currentActive === item.label }"
        @click="changeActive(item.label)"
      >
        {{ item.label }}
        <div class="icon" v-if="item.hasIcon">
          <van-icon
            name="arrow-up"
            @click.stop="handleArrow('up')"
            :class="{ active: currentActive === '价格' && priceSortType === 'up' }"
          />
          <van-icon
            name="arrow-down"
            @click.stop="handleArrow('down')"
            :class="{ active: currentActive === '价格' && priceSortType === 'down' }"
          />
        </div>
      </div>
    </div>
    <van-list
      v-model="loading"
      :finished="finished"
      finished-text="没有更多了"
      @load="onLoad"
      offset="50"
      :immediate-check="false"
    >
      <van-empty description="暂无商品" v-if="GoodsItems.length === 0" />
      <GoodsItem v-else v-for="item in GoodsItems" :key="item.id" :GoodsItems="item"></GoodsItem>
    </van-list>
  </div>
</template>

<style scoped lang="less">
.search-list {
  padding-top: 46px;
  background-color: #f5f5f5;
  min-height: 667px;
}
.sort-btns {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 14px 0;
  height: 36px;
  line-height: 36px;
  background-color: #fff;
  .sort-item {
    display: flex;
    text-align: center;
    font-size: 20px;
    font-weight: 500;
    .icon {
      display: flex;
      margin-left: 14px;
      flex-direction: column;
      justify-content: space-around;
      font-size: 16px;
      :deep(.van-icon-arrow-down) {
        margin-top: -11px;
      }
      :deep(.van-icon) {
        font-weight: 600;
        color: #333;
      }

      :deep(.van-icon.active) {
        color: #e49a3d;
      }

      :deep(.van-icon-arrow-down) {
        margin-top: -11px;
      }
    }
  }
  .sort-item.active {
    color: #e49a3d;
  }
}
</style>
