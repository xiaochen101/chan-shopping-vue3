<script setup>
import { areaList } from '@vant/area-data'
import { ref } from 'vue'
import { updateAddress, deleteAddress } from '@/api/address'
import { useUserStore } from '@/stores/user'
import { useAddressStore } from '@/stores/address'
import { useRoute, useRouter } from 'vue-router'
const addressInfo = ref({})
const userStore = useUserStore()
const addressStore = useAddressStore()
const route = useRoute()
const router = useRouter()

// 回显
const echo = async () => {
  if (userStore.userToken.token) {
    await addressStore.getaddressActions()
  }
  const addressId = route.query.id
  const addressLists = addressStore.addressList.address_list
  const editAdress = addressLists.find((item) => String(item.id) === addressId)

  // 获取省编码/城市编码/地区编码
  const getAreaCode = (list, name) => {
    for (const key in list) {
      if (list[key] === name) {
        return key
      }
    }
    return ''
  }

  // 调用函数获取编码
  const provinceCode = getAreaCode(areaList.province_list, editAdress.province)
  const cityCode = getAreaCode(areaList.city_list, editAdress.city)
  const countyCode = getAreaCode(areaList.county_list, editAdress.district)

  // 拼接编码
  const areaCode = `${provinceCode} ${cityCode} ${countyCode}`

  addressInfo.value = {
    id: editAdress.id,
    name: editAdress.receiver_name,
    tel: editAdress.receiver_phone,
    province: editAdress.province,
    city: editAdress.city,
    county: editAdress.district,
    addressDetail: editAdress.detailed_address,
    areaCode: areaCode,
    isDefault: editAdress.is_default
  }
}

echo()

const onSave = async (content) => {
  await updateAddress({
    address_id: content.id,
    receiver_name: content.name,
    receiver_phone: content.tel,
    province: content.province,
    city: content.city,
    district: content.county,
    detailed_address: content.addressDetail,
    is_default: content.isDefault
  })
  showToast('更新地址成功')
  setTimeout(() => {
    router.go(-1)
  }, 1000)
}
const onDelete = async (content) => {
  await deleteAddress({
    address_id: content.id
  })
  showToast('删除地址成功')
  setTimeout(() => {
    router.go(-1)
  }, 1000)
}
</script>

<template>
  <div class="list">
    <van-nav-bar title="编辑收货地址" @click-left="router.go(-1)" left-arrow />
    <van-address-edit
      @save="onSave"
      @delete="onDelete"
      :address-info="addressInfo"
      show-delete
      show-set-default
      :area-list="areaList"
    />
  </div>
</template>

<style scoped lang="less"></style>
