import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/views/layout/index.vue'
import Search from '@/views/search/index.vue'
import SearchList from '@/views/search/searchList.vue'
import ProDetail from '@/views/prodetail/index.vue'
import Login from '@/views/login/index.vue'
import Pay from '@/views/pay/index.vue'

import UserInfo from '@/views/my/index.vue'
import MyOrder from '@/views/my/myOrderView.vue'
import Wallet from '@/views/my/myWalletView.vue'
import Coupons from '@/views/my/myCouponsView.vue'
import Points from '@/views/my/myPointsView.vue'
import GetCoupons from '@/views/my/myGetcouponsView.vue'
import Exchange from '@/views/my/myExchangeView.vue'
import Help from '@/views/my/myHelpView.vue'

import Address from '@/views/address/index.vue'
import AddList from '@/views/address/addList.vue'
import EditAddress from '@/views/address/editAddress.vue'

import Home from '@/views/layout/homeView.vue'
import Category from '@/views/layout/categoryView.vue'
import Cart from '@/views/layout/cartView.vue'
import User from '@/views/layout/userView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      component: Login
    },
    {
      path: '/',
      component: Layout,
      redirect: '/home',
      children: [
        {
          path: 'home',
          component: Home
        },
        {
          path: 'category',
          component: Category
        },
        {
          path: 'cart',
          component: Cart
        },
        {
          path: 'user',
          component: User
        }
      ]
    },
    {
      path: '/search',
      component: Search
    },
    {
      path: '/searchList',
      component: SearchList
    },
    {
      path: '/prodetail/:id',
      component: ProDetail
    },
    {
      path: '/pay',
      component: Pay
    },
    {
      path: '/address',
      component: Address
    },
    {
      path: '/addList',
      component: AddList
    },
    {
      path: '/editAddress',
      component: EditAddress
    },
    {
      path: '/userinfo',
      component: UserInfo
    },
    {
      path: '/myorder',
      component: MyOrder
    },
    {
      path: '/wallet',
      component: Wallet
    },
    {
      path: '/coupons',
      component: Coupons
    },
    {
      path: '/points',
      component: Points
    },
    {
      path: '/getcoupons',
      component: GetCoupons
    },
    {
      path: '/exchange',
      component: Exchange
    },
    {
      path: '/help',
      component: Help
    }
  ]
})
const authUrlPrefixes = ['/pay', '/myorder']
router.beforeEach((to) => {
  // 1. to 往哪里去， 到哪去的路由信息对象
  // 2. from 从哪里来， 从哪来的路由信息对象

  const needAuth = authUrlPrefixes.some((prefix) => to.path.startsWith(prefix))
  if (!needAuth) {
    return true
  } else {
    const storageData = JSON.parse(localStorage.getItem('token') || '{}')
    const token = storageData.userToken?.token?.access || '' // 获取本地存储的Token
    return token ? true : '/login'
  }
})
export default router
