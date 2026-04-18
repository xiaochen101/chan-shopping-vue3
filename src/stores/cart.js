import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getCartList, updateCheckStatus, updateCart, deleteCart } from '@/api/cart'

export const useCartStore = defineStore(
  'cart',
  () => {
    const cartTotal = ref('')
    const cartList = ref([])

    // 商品总数
    const cartGoodsTotal = computed(() => {
      const cartLists = cartList.value.cart_list || []
      return cartLists.reduce((sum, item) => sum + item.cart_info.goodsNum, 0)
    })
    // 选中的商品
    const selCartList = computed(() => {
      const cartLists = cartList.value.cart_list || []
      return cartLists.filter((item) => item.cart_info.is_checked)
    })
    // 选中的商品总数
    const selCount = computed(() => {
      return selCartList.value.reduce((sum, item) => sum + item.cart_info.goodsNum, 0)
    })
    // 选中的商品总价
    const selPrice = computed(() => {
      const price = selCartList.value.reduce(
        (sum, item) => sum + item.cart_info.goodsNum * item.goods.now_price,
        0
      )
      return price.toFixed(2)
    })
    // 全选
    const isAllcheck = computed(() => {
      const cartLists = cartList.value.cart_list || []
      return cartLists.every((item) => item.cart_info.is_checked)
    })

    const setCartTotalInfo = (newCartTotal) => {
      cartTotal.value = newCartTotal
    }

    const getCartActions = async () => {
      const { data } = await getCartList()
      cartList.value = data
      cartTotal.value = data.total
    }

    const changeCheck = (cartId) => {
      const cartLists = cartList.value.cart_list
      const goods = cartLists.find((item) => item.cart_info.id === cartId)
      goods.cart_info.is_checked = !goods.cart_info.is_checked
    }

    const updateCheckStatusActions = async (params) => {
      const cartIds = []
      cartIds.push(params)
      changeCheck(params)
      await updateCheckStatus({
        cartIds: cartIds
      })
    }
    const changeAllcheck = (flag) => {
      const cartLists = cartList.value.cart_list
      cartLists.forEach((item) => {
        item.cart_info.is_checked = flag
      })
    }
    const updateAllCheckStatusActions = async (flag) => {
      changeAllcheck(flag)
      const cartLists = cartList.value.cart_list
      const cartIds = cartLists.map((item) => item.cart_info.id)
      await updateCheckStatus({
        cartIds: cartIds
      })
    }

    const changeCountBoxNum = (params) => {
      const cartLists = cartList.value.cart_list
      const goods = cartLists.find((item) => item.cart_info.goodsId === params.goodsId)
      goods.cart_info.goodsNum = params.goodsNum
    }

    const updateCartActions = async (params) => {
      // 先本地修改，然后再传给后台
      changeCountBoxNum(params)
      const res = await updateCart(params)
      setCartTotalInfo(res.data.total_goods_num)
    }

    const delSelect = async () => {
      const selCartLists = selCartList.value
      const cartIds = selCartLists.map((item) => item.cart_info.id)
      await deleteCart({ cartIds: cartIds })
      // 重新拉取最新的购物车数据 (重新渲染)
      getCartActions()
    }

    return {
      cartTotal,
      cartList,
      cartGoodsTotal,
      selCartList,
      selCount,
      selPrice,
      isAllcheck,
      setCartTotalInfo,
      getCartActions,
      changeCheck,
      updateCheckStatusActions,
      changeAllcheck,
      updateAllCheckStatusActions,
      changeCountBoxNum,
      updateCartActions,
      delSelect
    }
  },
  {
    persist: {
      key: 'cartTotal',
      pick: ['cartTotal']
    }
  }
)
