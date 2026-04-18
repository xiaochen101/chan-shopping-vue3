<script setup>
import { getOrderList, orderCancel } from '@/api/order'
import { useUserStore } from '@/stores/user'
import { useRoute, useRouter } from 'vue-router'
import { ref } from 'vue'
defineOptions({ name: 'MyorderIndex' })
const active = ref(70)
const order_list = ref([])
const loading = ref(false)
const finished = ref(false)
const page = ref(1)
const orderStatus = ref(70)
const tabList = [
  { name: 70, title: '全部' },
  { name: 10, title: '待支付' },
  { name: 20, title: '待发货' },
  { name: 30, title: '待收货' },
  { name: 40, title: '待评价' }
]
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()

const getData = async (pageNum, orderStatus) => {
  loading.value = true
  try {
    const { data } = await getOrderList({
      page: pageNum,
      order_status: orderStatus
    })
    if (pageNum === 1) {
      order_list.value = data.order_list
    } else {
      // 下一页：追加数据
      order_list.value = [...order_list.value, ...data.order_list]
    }
    page.value = pageNum
    finished.value = pageNum >= data.total_pages
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

if (userStore.userToken.token) {
  const type = route.query.type
  if (type !== undefined && !isNaN(Number(type))) {
    active.value = Number(type)
    orderStatus.value = Number(type)
  }
  getData(page.value, orderStatus.value)
}
const canCancelOrder = (status) => {
  const allowCancelStatus = [10, 20, 30]
  return allowCancelStatus.includes(status)
}
const cancelOrder = (orderId) => {
  showConfirmDialog({
    title: '温馨提示',
    message: '确认取消订单吗？'
  })
    .then(async () => {
      await orderCancel({ orderId: orderId })
      page.value = 1
      finished.value = false
      loading.value = false
      getData(page.value, orderStatus.value)
    })
    .catch(() => {})
}

const onLoad = async () => {
  if (loading.value || finished.value) return
  page.value += 1
  await getData(page.value, orderStatus.value)
}

const getOrderStatusText = (status) => {
  const statusMap = {
    10: '待支付',
    20: '待发货',
    30: '待收货',
    40: '待评价',
    50: '已完成',
    60: '已取消'
  }
  return statusMap[status] || '未知状态'
}

const onClick = (name) => {
  orderStatus.value = name
  page.value = 1
  finished.value = false
  loading.value = false
  router
    .replace({
      path: route.path,
      query: { type: name }
    })
    .catch(() => {})

  getData(page.value, orderStatus.value)
}
</script>

<template>
  <div class="myorder">
    <van-nav-bar fixed title="我的订单" left-arrow @click-left="router.go(-1)" />
    <van-tabs v-model:active="active" @change="onClick">
      <van-tab v-for="tab in tabList" :key="tab.name" :title="tab.title" :name="tab.name">
        <van-list
          v-if="order_list.length > 0"
          v-model="loading"
          :immediate-check="false"
          offset="50"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <div class="orders" v-for="item in order_list" :key="item.id">
            <div class="time-stauts">
              <div class="time">{{ item.create_time }}</div>
              <div class="status">{{ getOrderStatusText(item.orderStatus) }}</div>
            </div>
            <div class="goods-card" v-for="goods in item.ordersItems" :key="goods.id">
              <van-card
                :num="goods.goodsNum"
                :price="goods.goodsPrice"
                :title="goods.goodsName"
                :thumb="goods.goodsLink"
              />
            </div>
            <div class="total-amount">
              <span>共{{ item.goodsTotalNum }}件商品，合计：</span>
              <span class="money">￥{{ item.payAmount }}</span>
            </div>
            <div class="cancel" v-if="canCancelOrder(item.orderStatus)">
              <button @click="cancelOrder(item.id)">取消订单</button>
            </div>
          </div>
        </van-list>
        <van-empty v-else description="暂无相关数据" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<style scoped lang="less">
.myorder {
  padding-top: 46px;
  min-height: 667px;
  background-color: #f5f5f5;
}
.van-tab {
  font-size: 15px;
}
.orders {
  width: 94%;
  margin: 10px auto;
  background-color: #fff;
  padding: 10px;
  .time-stauts {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    font-size: 14px;
    .time {
      color: #777;
    }
    .status {
      color: #fa2209;
    }
  }
  .goods-card {
    .van-card {
      padding: 10px;
      color: #323233;
      font-size: 14px;
      background-color: #fff;
      :deep(.van-card__content) {
        padding: 10px;
      }
      :deep(.van-card__price) {
        color: #fa2209 !important;
      }
      :deep(.van-card__thumb) {
        width: 100px;
        height: 88px;
      }
      :deep(.van-card__title) {
        font-weight: 500;
        color: #323233;
        font-size: 14px;
      }
    }
  }
  .total-amount {
    text-align: right;
    text-align: right;
    color: #323233;
    font-size: 14px;
    background-color: #fff;
    .money {
      color: #fa2209;
    }
  }
  .cancel {
    display: flex;
    justify-content: flex-end;
    margin-top: 10px;
    button {
      border-radius: 7px;
      padding: 4px 14px;
      font-size: 14px;
      color: #383838;
      border: 1px solid #a8a8a8;
      background-color: transparent;
    }
  }
}
</style>
