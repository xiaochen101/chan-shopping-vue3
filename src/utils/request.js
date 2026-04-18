/* 封装axios用于发送请求 */
import axios from 'axios'
import router from '@/router'
import { showFailToast } from 'vant'
// 创建一个新的axios实例
const request = axios.create({
  baseURL: 'https://www.chandev.top/api',
  timeout: 5000
})

// 添加请求拦截器
request.interceptors.request.use(
  function (config) {
    // 在发送请求之前做些什么
    showLoadingToast({
      message: '请求中...',
      forbidClick: true,
      loadingType: 'spinner',
      duration: 0
    })
    const storageData = JSON.parse(localStorage.getItem('token') || '{}')
    const token = storageData.userToken?.token?.access || '' // 获取本地存储的Token
    if (token) {
      // Django JWT认证要求的格式：Authorization: Bearer <token>
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error)
  }
)

// 添加响应拦截器
request.interceptors.response.use(
  function (response) {
    // 对响应数据做点什么
    closeToast()
    return response.data
  },
  function (error) {
    // 对响应错误做点什么
    closeToast()
    if (!error.response) {
      showFailToast('网络异常，请稍后重试')
      return new Promise(() => {}) // 卡住，不抛异常
    }
    if (error.response && error.response.status === 401) {
      closeToast()

      showConfirmDialog({
        title: '温馨提示',
        message: '您的登录已过期，请重新登录后再试',
        cancelButtonText: '再逛逛',
        confirmButtonText: '去登录'
      })
        .then(() => {
          localStorage.removeItem('token')
          router.replace({
            path: '/login',
            query: {
              backUrl: router.currentRoute.value.fullPath
            }
          })
        })
        .catch(() => {
          // on cancel
          router.replace('/home')
        })
      return new Promise(() => {})
    }
    return Promise.reject(error)
  }
)

export default request
