<script setup>
import { ref } from 'vue'
defineOptions({ name: 'GoodsItemIndex' })

const sold = ref('')
const props = defineProps(['GoodsItems'])

const getSold = () => {
  sold.value = `已售 ${props.GoodsItems.sold}`
}
getSold()
</script>

<template>
  <div class="goods-item">
    <van-card
      :price="GoodsItems.now_price"
      :origin-price="GoodsItems.old_price"
      :desc="sold"
      :title="GoodsItems.name"
      :thumb="GoodsItems.link"
      @click="$router.push(`/prodetail/${GoodsItems.id}`)"
    >
    </van-card>
  </div>
</template>

<style lang="less" scoped>
.van-card {
  width: 94%;
  margin: 10px auto;
  padding: 10px;
  color: #323233;
  font-size: 14px;
  background-color: #fff;
  .van-card__content {
    padding: 10px;
  }
  :deep(.van-card__price) {
    color: #fa2209 !important;
  }
  .van-card__thumb {
    width: 88px;
    height: 88px;
  }
  :deep(.van-card__desc.van-ellipsis) {
    font-size: 12px;
  }
}
</style>
