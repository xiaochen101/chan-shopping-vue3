import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUserInfo, getuserAsset } from '@/api/user'
import { useCartStore } from '@/stores/cart'
import { useAddressStore } from '@/stores/address'
export const useUserStore = defineStore(
  'user',
  () => {
    const userToken = ref({ token: '' })
    const userInfo = ref({})
    const userAsset = ref({})

    const setUserToken = (obj) => {
      userToken.value = obj
    }

    const getUserInfoActions = async () => {
      const { data } = await getUserInfo()
      userInfo.value = data
    }
    const getuserAssetActions = async () => {
      const { data } = await getuserAsset()
      userAsset.value = data
    }
    const logout = () => {
      userToken.value = { token: '' }
      userInfo.value = {}
      userAsset.value = {}
      const cartStore = useCartStore()
      cartStore.cartTotal = ''
      cartStore.cartList = []
      const addressStore = useAddressStore()
      addressStore.addressList = []
    }
    return {
      userToken,
      userInfo,
      userAsset,
      setUserToken,
      getUserInfoActions,
      getuserAssetActions,
      logout
    }
  },
  {
    persist: {
      key: 'token',
      pick: ['userToken']
    }
  }
)
