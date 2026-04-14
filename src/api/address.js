import request from '@/utils/request'
// 获取地址列表
export const getAddressList = () => {
  return request.get('http://smart-shop.itheima.net/index.php?s=/api/address/list')
}
// 新增收货地址
export const addAddress = () => {
  return request.post('http://smart-shop.itheima.net/index.php?s=/api/address/add', {
    form: {
      name: '好好学习',
      phone: '19811845555',
      region: [
        {
          value: '1341',
          label: '山东省'
        },
        {
          value: '1366',
          label: '淄博市'
        },
        {
          value: '1368',
          label: '张店区'
        }
      ],
      detail: '山东理工大学西校区'
    }
  })
}
