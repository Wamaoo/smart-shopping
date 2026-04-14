import { setInfo, getInfo } from '@/utils/storage'
export default {
  // 开启命名空间
  namespaced: true,
  state () {
    return {
      // 个人权证相关
      userInfo: getInfo()
    }
  },
  mutations: {
    // 所有mutations的第一个参数都是state
    setUserInfo (state, obj) {
      state.userInfo = obj
      setInfo(obj)
    }
  },
  actions: {
    logout (context) {
      // 重置个人信息
      context.commit('setUserInfo', {})
      // 购物车信息重置
      context.commit('cart/setCartList', [], { root: true })
    }
  },
  getters: {}
}
