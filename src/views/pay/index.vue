<template>
  <div class="pay">
    <van-nav-bar title="确认订单" left-arrow @click-left="$router.back()" />
    <!-- 地址 -->
    <div class="address" v-if="addressInfo" @click="showAddress = true">
      <div class="info">
        <span class="name">{{ addressInfo.name }}</span>
        <span class="phone">{{ addressInfo.phone }}</span>
      </div>
      <div class="detail">{{ addressInfo.province }}{{ addressInfo.city }}{{ addressInfo.district }}{{ addressInfo.detail }}</div>
    </div>
    <div class="address empty" v-else @click="$toast('请先添加地址')">
      请添加收货地址
    </div>
    <!-- 商品列表 -->
    <div class="goods-list">
      <div class="goods-item" v-for="item in goodsList" :key="item.goods_id">
        <img :src="item.goods_image" alt="" />
        <div class="info">
          <p class="name text-ellipsis-2">{{ item.goods_name }}</p>
          <p class="price">¥{{ item.goods_price }} x {{ item.goods_num }}</p>
        </div>
      </div>
    </div>
    <!-- 合计 -->
    <div class="total">
      <span>合计：</span>
      <span class="price">¥{{ totalPrice }}</span>
    </div>
    <!-- 提交 -->
    <div class="footer-fixed">
      <div class="price">实付款：<span>¥{{ totalPrice }}</span></div>
      <div class="btn" @click="submitOrder">提交订单</div>
    </div>
  </div>
</template>

<script>
import { checkOrder, submitOrder } from '@/api/order'
export default {
  name: 'PayPage',
  data () {
    return {
      addressInfo: null,
      goodsList: [],
      totalPrice: '0.00',
      showAddress: false
    }
  },
  created () {
    this.loadData()
  },
  methods: {
    async loadData () {
      const mode = this.$route.query.mode || 'cart'
      const obj = {}
      if (mode === 'cart') {
        obj.cartIds = this.$route.query.cartIds
      }
      const res = await checkOrder(mode, obj)
      this.addressInfo = res.data.addressInfo || null
      this.goodsList = res.data.goodsList
      this.totalPrice = res.data.totalPrice
    },
    async submitOrder () {
      const mode = this.$route.query.mode || 'cart'
      const obj = {}
      if (mode === 'cart') {
        obj.cartIds = this.$route.query.cartIds
      }
      await submitOrder(mode, obj)
      this.$toast('提交成功')
      this.$router.push('/myorder')
    }
  }
}
</script>

<style lang="less" scoped>
.pay {
  padding-bottom: 60px;
  background-color: #f5f5f5;
  min-height: 100vh;
}
.address {
  background-color: #fff;
  padding: 15px;
  margin: 10px;
  border-radius: 8px;
  font-size: 14px;
  &.empty {
    color: #999;
    text-align: center;
  }
  .info {
    .name { margin-right: 10px; font-weight: bold; }
    .phone { color: #666; }
  }
  .detail {
    margin-top: 5px;
    color: #666;
  }
}
.goods-list {
  background-color: #fff;
  margin: 10px;
  border-radius: 8px;
  padding: 10px;
  .goods-item {
    display: flex;
    padding: 10px 0;
    img { width: 80px; height: 80px; }
    .info {
      flex: 1;
      padding-left: 10px;
      .name { font-size: 14px; }
      .price { color: #fa2209; margin-top: 10px; }
    }
  }
}
.total {
  background-color: #fff;
  margin: 10px;
  border-radius: 8px;
  padding: 15px;
  text-align: right;
  font-size: 14px;
  .price { color: #fa2209; font-size: 18px; }
}
.footer-fixed {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  padding: 0 10px;
  .price span { color: #fa2209; font-size: 18px; }
  .btn {
    background-color: #fa2f21;
    color: #fff;
    padding: 10px 30px;
    border-radius: 20px;
  }
}
</style>
