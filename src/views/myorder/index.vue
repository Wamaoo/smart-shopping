<template>
  <div class="myorder">
    <van-nav-bar title="我的订单" left-arrow @click-left="$router.back()" />
    <!-- 订单列表 -->
    <div v-if="orderList.length">
      <OrderListItem v-for="item in orderList" :key="item.order_id" :item="item" />
    </div>
    <div v-else class="empty">
      <img src="@/assets/empty.png" alt="" />
      <p>暂无订单</p>
    </div>
  </div>
</template>

<script>
import { getMyOrderList } from '@/api/order'
import OrderListItem from '@/components/OrderListItem.vue'
export default {
  name: 'MyOrderPage',
  components: { OrderListItem },
  data () {
    return {
      orderList: [],
      page: 1
    }
  },
  created () {
    this.loadOrders()
  },
  methods: {
    async loadOrders () {
      const dataType = this.$route.query.dataType || 'all'
      const res = await getMyOrderList(dataType, this.page)
      this.orderList = res.data.list || []
    }
  }
}
</script>

<style lang="less" scoped>
.myorder {
  background-color: #f5f5f5;
  min-height: 100vh;
}
.empty {
  text-align: center;
  padding-top: 100px;
  img { width: 140px; height: 92px; }
  p { color: #999; margin-top: 20px; }
}
</style>
