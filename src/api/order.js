import request from '@/utils/request'

export const checkOrder = (mode, obj) => {
  return request.get('http://smart-shop.itheima.net/index.php?s=/api/checkout/order', {
    params: {
      mode, // buyNow立即购买，cart购物车
      delivery: 10, // 10快递配送 20上门自提
      shopId: 0, // 自提门店
      couponId: 0, // 优惠卷Id
      isUsePoints: 0, // 积分抵扣
      ...obj
    }
  })
}
// 提交订单
export const submitOrder = (mode, obj) => {
  return request.post('http://smart-shop.itheima.net/index.php?s=/api/checkout/submit', {
    mode,
    delivery: 10, // 快递配送
    couponId: 0,
    isUsePoints: 0,
    payType: 10, // 余额支付
    ...obj
  })
}
// 订单列表
export const getMyOrderList = (dataType, page) => {
  return request.get('/order/list', {
    params: {
      dataType,
      page
    }
  })
}
