<script setup>
import { areaList } from '@vant/area-data'
import { addAddress } from '@/api/address'
import { useRouter } from 'vue-router'

const router = useRouter()

const onSave = async (content) => {
  await addAddress({
    receiver_name: content.name,
    receiver_phone: content.tel,
    province: content.province,
    city: content.city,
    district: content.county,
    detailed_address: content.addressDetail,
    is_default: content.isDefault
  })
  showToast('新增地址成功')
  setTimeout(() => {
    router.go(-1)
  }, 1000)
}
</script>

<template>
  <div class="list">
    <van-nav-bar title="新增收货地址" @click-left="router.go(-1)" left-arrow />
    <van-address-edit
      show-set-default
      @save="onSave"
      :area-list="areaList"
      :area-columns-placeholder="['请选择', '请选择', '请选择']"
    />
  </div>
</template>

<style scoped lang="less"></style>
