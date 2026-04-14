import Vue from 'vue'
import VueRouter from 'vue-router'
// 程序一开始就加载
import Layout from '@/views/layout'
import Home from '@/views/layout/home.vue'
import Cart from '@/views/layout/cart.vue'
import User from '@/views/layout/user.vue'
import Category from '@/views/layout/category.vue'

import store from '@/store'
// 异步组件改造，点击相应的组件才加载
const Login = () => import('@/views/login')
const Search = () => import('@/views/search')
const Pay = () => import('@/views/pay')
const Prodetail = () => import('@/views/prodetail')
const Myorder = () => import('@/views/myorder')
const SearchList = () => import('@/views/search/list')
Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    { path: '/login', component: Login },
    {
      path: '/',
      component: Layout,
      redirect: '/home',
      children: [
        { path: '/home', component: Home },
        { path: '/cart', component: Cart },
        { path: '/user', component: User },
        { path: '/category', component: Category }
      ]
    },
    { path: '/search', component: Search },
    { path: '/searchlist', component: SearchList },
    { path: '/pay', component: Pay },
    // 动态路由传参，确定将来时哪个商品，路由传参中携带id
    { path: '/prodetail/:id', component: Prodetail },
    { path: '/myorder', component: Myorder }
  ]
})

// 数组：需要权限访问的路径
const authUrls = ['/pay', '/myorder']
// 全局前置导航守卫
// 只有全局前置守卫放行了，才能到达响应页面
router.beforeEach((to, from, next) => {
  if (!authUrls.includes(to.path)) {
    // 非权限页面，直接放行
    next()
    return
  }
  // 权限页面，需要判断token
  const token = store.getters.token
  // console.log(token)
  if (token) {
    next()
  } else {
    next('/login')
  }
})
export default router
