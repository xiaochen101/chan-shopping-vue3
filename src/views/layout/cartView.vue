<script setup>
import CountBox from '@/components/CountBox.vue'
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'
defineOptions({ name: 'CartPage' })

const isEdit = ref(false)
const userStore = useUserStore()
const cartStore = useCartStore()
const router = useRouter()

const getCartList = async () => {
  if (userStore.userToken.token) {
    await cartStore.getCartActions()
  }
}
getCartList()
const edit = () => {
  isEdit.value = !isEdit.value
}
const changeCheck = async (cartId) => {
  await cartStore.updateCheckStatusActions(cartId)
}
const changeAllcheck = async () => {
  await cartStore.updateAllCheckStatusActions(!cartStore.isAllcheck)
}
const updateCart = async (params) => {
  await cartStore.updateCartActions(params)
}
const goPay = () => {
  if (isEdit.value) {
    showConfirmDialog({
      title: '温馨提示',
      message: '确认删除吗',
      cancelButtonText: '取消',
      confirmButtonText: '删除'
    })
      .then(async () => {
        await cartStore.delSelect()
        isEdit.value = !isEdit.value
      })
      .catch(() => {
        // on cancel
      })
  } else {
    const cartIds = cartStore.selCartList.map((item) => item.cart_info.id)
    router.push({
      path: '/pay',
      query: {
        mode: 'cart',
        cartIds: cartIds,
        deliveryType: 10,
        payType: 10
      }
    })
  }
}
</script>

<template>
  <div class="cart">
    <div class="cart-info" v-if="cartStore.cartList?.cart_list?.length > 0">
      <van-nav-bar title="购物车" fixed />
      <div class="cart-all">
        <div class="all">
          共<i>{{ cartStore.cartTotal }}</i
          >件商品
        </div>
        <div class="edit" @click="edit()">
          <van-icon name="edit" />
          {{ isEdit ? '取消编辑' : '编辑' }}
        </div>
      </div>
      <div class="cart-list" v-for="item in cartStore.cartList.cart_list" :key="item.cart_info.id">
        <div class="cart-item">
          <van-checkbox
            @click="changeCheck(item.cart_info.id)"
            :model-value="item.cart_info.is_checked"
            checked-color="#ee0a24"
          ></van-checkbox>
          <van-card
            @click="$router.push(`/prodetail/${item.cart_info.goodsId}`)"
            :price="item.goods.now_price"
            :title="item.goods.name"
            :thumb="item.goods.link"
          />
          <CountBox
            @update:model-value="
              (goodsNum) => updateCart({ goodsNum: goodsNum, goodsId: item.cart_info.goodsId })
            "
            v-model="item.cart_info.goodsNum"
          ></CountBox>
        </div>
      </div>
      <van-submit-bar
        @submit="goPay"
        :disabled="cartStore.selCount === 0"
        :price="cartStore.selPrice * 100"
        :decimal-length="2"
        :button-text="isEdit ? '删除' : `结算(${cartStore.selCount})`"
      >
        <van-checkbox
          @click="changeAllcheck"
          :model-value="cartStore.isAllcheck"
          checked-color="#ee0a24"
          >全选</van-checkbox
        >
      </van-submit-bar>
    </div>
    <!-- 空购物车 -->
    <div class="cart-info-empty" v-else>
      <van-nav-bar title="购物车" fixed />
      <van-empty description="购物车为空">
        <van-button round type="danger" class="bottom-button" @click="$router.push('/home')"
          >去逛逛</van-button
        >
      </van-empty>
    </div>
  </div>
</template>

<style scoped lang="less">
.cart {
  padding-top: 46px;
  padding-bottom: 100px;
  background-color: #f5f5f5;
  min-height: 667px;
}
.cart-all {
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;
  font-size: 14px;
  .all {
    i {
      font-style: normal;
      margin: 0 2px;
      color: #fa2209;
      font-size: 16px;
    }
  }
  .edit {
    .van-icon {
      font-size: 18px;
    }
  }
}
.cart-item {
  display: flex;
  justify-content: space-between;
  position: relative;
  margin: 0 10px 10px 10px;
  padding: 10px;
  background-color: #ffffff;
  border-radius: 5px;
  .van-card {
    background-color: #fff;
    font-size: 15px;
    width: 310px;
    padding: 8px 0;

    :deep(.van-card__content) {
      padding: 10px 5px;
    }
    :deep(.van-card__thumb) {
      width: 100px;
      height: 100px;
    }
    :deep(.van-card__title) {
      font-weight: 500;
    }
    :deep(.van-card__price) {
      color: #fa2209;
    }
  }

  .btn {
    position: absolute;
    right: 15px;
    bottom: 28px;
    :deep(button) {
      width: 30px;
      height: 30px;
      font-size: 14px;
      line-height: 30px;
    }
    :deep(input) {
      width: 40px;
      height: 30px;
      font-size: 14px;
      line-height: 30px;
    }
  }
}
.van-submit-bar {
  bottom: 50px;
}
.bottom-button {
  width: 160px;
  height: 40px;
}
</style>
