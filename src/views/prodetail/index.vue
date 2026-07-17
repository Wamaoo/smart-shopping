<template>
  <div class="prodetail">
    <van-nav-bar title="商品详情" left-arrow @click-left="$router.back()" />
    <!-- 商品图片 -->
    <van-swipe :autoplay="3000" indicator-color="white">
      <van-swipe-item v-for="(img, i) in detail.goods_images" :key="i">
        <img :src="img" style="width:100%;height:300px" />
      </van-swipe-item>
    </van-swipe>
    <!-- 商品信息 -->
    <div class="info">
      <p class="price">¥{{ detail.goods_price_min }}</p>
      <p class="name text-ellipsis-2">{{ detail.goods_name }}</p>
      <p class="sales">已售 {{ detail.goods_sales || 0 }} 件</p>
    </div>
    <!-- 底部操作栏 -->
    <div class="footer-fixed">
      <div class="btn" @click="addCart">加入购物车</div>
    </div>
  </div>
</template>

<script>
import { getProDetail } from '@/api/product'
import { addCart } from '@/api/cart'
import loginConfirm from '@/mixins/loginConfirm'
export default {
  name: 'ProDetailPage',
  mixins: [loginConfirm],
  data () {
    return {
      detail: {}
    }
  },
  created () {
    const id = this.$route.params.id
    this.loadDetail(id)
  },
  methods: {
    async loadDetail (id) {
      const res = await getProDetail(id)
      this.detail = res.data.detail
    },
    async addCart () {
      if (this.loginConfirm()) return
      await addCart(this.detail.goods_id, 1, this.detail.goods_sku_id || 0)
      this.$toast('已加入购物车')
    }
  }
}
</script>

<style lang="less" scoped>
.prodetail {
  padding-bottom: 60px;
  background-color: #f5f5f5;
  min-height: 100vh;
}
.info {
  background-color: #fff;
  padding: 15px;
  margin: 10px;
  border-radius: 8px;
  .price { color: #fa2209; font-size: 22px; font-weight: bold; }
  .name { font-size: 15px; margin: 10px 0; }
  .sales { color: #999; font-size: 12px; }
}
.footer-fixed {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  .btn {
    width: 90%;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background-color: #fa2f21;
    color: #fff;
    border-radius: 20px;
  }
}
</style>
