import { defineStore } from 'pinia'
import { getAddressList } from '@/api/address'
import { ref } from 'vue'
export const useAddressStore = defineStore('address', () => {
  const addressList = ref([])

  const getaddressActions = async () => {
    const { data } = await getAddressList()
    addressList.value = data
  }
  return {
    addressList,
    getaddressActions
  }
})
