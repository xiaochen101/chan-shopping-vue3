<script setup>
import { ref } from 'vue'
import { setDefaultAddress } from '@/api/address'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useAddressStore } from '@/stores/address'

const chosenAddressId = ref('')
const list = ref([])
const router = useRouter()
const userStore = useUserStore()
const addressStore = useAddressStore()

const onAdd = () => {
  router.push('/addList')
}
const onEdit = (content) => {
  router.push({
    path: '/editAddress',
    query: { id: content.id }
  })
}
const getAddressList = async () => {
  if (userStore.userToken.token) {
    await addressStore.getaddressActions()
  }
  if (addressStore.addressList && addressStore.addressList.address_list) {
    const newAddressList = addressStore.addressList.address_list.map((item) => {
      const fullAddress = [item.province, item.city, item.district, item.detailed_address].join('')
      return {
        id: String(item.id),
        name: item.receiver_name,
        tel: item.receiver_phone,
        address: fullAddress,
        isDefault: item.is_default
      }
    })
    list.value = newAddressList
    const defaultAddress = newAddressList.find((item) => item.isDefault)
    if (defaultAddress) {
      chosenAddressId.value = defaultAddress.id
    } else if (newAddressList.length > 0) {
      chosenAddressId.value = newAddressList[0].id
    }
  }
}
getAddressList()
const change = async (item) => {
  await setDefaultAddress({
    address_id: item.id
  })
  getAddressList()
}
</script>

<template>
  <div class="address">
    <van-nav-bar title="收货地址" @click-left="router.go(-1)" left-arrow />
    <div class="address-info" v-if="list.length > 0">
      <van-address-list
        @select="change"
        @add="onAdd"
        @edit="onEdit"
        v-model="chosenAddressId"
        :list="list"
        default-tag-text="默认"
      />
    </div>
    <!-- 空地址列表 -->
    <div class="address-empty" v-else>
      <van-empty description="地址为空，去添加吧">
        <van-button @click="router.push('/addList')" round type="danger" class="bottom-button"
          >新增地址</van-button
        >
      </van-empty>
    </div>
  </div>
</template>

<style scoped lang="less">
.van-address-list__bottom {
  background-color: transparent;
}
.bottom-button {
  width: 160px;
  height: 40px;
}
</style>
