<script setup>
import { getPicCode, getMobileSmsCode, login } from '@/api/login'
import { useRoute, useRouter } from 'vue-router'
import { ref, onUnmounted } from 'vue'
import { useUserStore } from '@/stores/user'
defineOptions({
  name: 'LoginIndex'
})
const userStore = useUserStore()

const router = useRouter()
const route = useRoute()
const picUrl = ref('')
const captchaKey = ref('')
const totalSecond = ref(60) // 总秒数
const second = ref(60) // 倒计时的秒数
const timer = ref(null) // 定时器 id
const mobile = ref('') // 手机号
const captchaCode = ref('') // 图形验证码
const smsCode = ref('')
const BtnFlg = ref(false)

// 获取图形验证码
const picCode = async () => {
  const {
    data: { captcha_key: CaKey, img_captcha_url: ImgUrl }
  } = await getPicCode()
  captchaKey.value = CaKey
  picUrl.value = ImgUrl
}
picCode()

// 校验
const validFn = () => {
  if (!/^1[3-9]\d{9}$/.test(mobile.value)) {
    showToast('请输入正确的手机号')
    return false
  }
  if (!/^[a-zA-Z]{4}$/.test(captchaCode.value)) {
    showToast('请输入正确的图形验证码')
    return false
  }
  return true
}

// 获取短信验证码
const getCode = async () => {
  if (!validFn()) {
    return
  }
  if (!timer.value && second.value === totalSecond.value) {
    try {
      const { msg, sms_code: smsCode } = await getMobileSmsCode({
        phone: mobile.value,
        captcha_key: captchaKey.value,
        captcha_code: captchaCode.value
      })
      showSuccessToast({
        message: `${msg}短信验证码是：${smsCode}`,
        duration: 4000
      })
    } catch (error) {
      showFailToast({
        message: `${error.response.data.msg.non_field_errors}`,
        duration: 3000
      })
      return
    }

    // 开启倒计时
    timer.value = setInterval(() => {
      BtnFlg.value = true
      second.value--

      if (second.value < 1) {
        clearInterval(timer.value)
        timer.value = null
        second.value = totalSecond.value
        BtnFlg.value = false
      }
    }, 1000)
  }
}

// 登录
const loginSumbit = async () => {
  if (!validFn()) {
    return
  }
  try {
    const {
      data: { token }
    } = await login({
      phone: mobile.value,
      sms_code: smsCode.value
    })

    userStore.setUserToken({ token })
    const url = route.query.backUrl || '/'

    setTimeout(() => {
      router.replace(url)
    }, 1000)

    showSuccessToast('登录成功')
  } catch (error) {
    showFailToast({
      message: `${error.response.data.msg.non_field_errors}`,
      duration: 3000
    })
  }
}

onUnmounted(() => {
  clearInterval(timer.value)
})
</script>

<template>
  <div>
    <div class="login">
      <van-nav-bar title="会员登录" left-arrow @click-left="router.go(-1)" />
      <div class="container">
        <div class="title">
          <h1>手机号登录</h1>
          <p>未注册的手机号登录后将自动注册</p>
        </div>
        <div class="form">
          <div class="form-item">
            <input
              v-model="mobile"
              class="inp"
              maxlength="11"
              placeholder="请输入手机号码"
              type="text"
            />
          </div>
          <div class="form-item">
            <input
              v-model="captchaCode"
              class="inp"
              maxlength="5"
              placeholder="请输入图形验证码"
              type="text"
            />
            <img :src="picUrl" alt="" @click="picCode" />
          </div>
          <div class="form-item">
            <input v-model="smsCode" class="inp" placeholder="请输入短信验证码" type="text" />
            <button @click="getCode" :disabled="BtnFlg">
              {{ second === totalSecond ? '获取验证码' : second + `秒后重新发送` }}
            </button>
          </div>
        </div>
        <div class="login-btn" @click="loginSumbit">登录</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.container {
  padding: 74px 44px;
  .title h1 {
    font-size: 40px;
    color: #191919;
    font-weight: 400;
  }
  .title p {
    margin-top: 14px;
    color: #b3b3b3;
    font-size: 20px;
  }
  .form-item {
    border-bottom: 1px solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
      outline: none;
      height: 32px;
      line-height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
      width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
    }
    button:disabled {
      cursor: not-allowed;
      color: #909399;
    }
  }
  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg, #ecb53c, #ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
