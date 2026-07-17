<template>
  <div class="search-list">
    <van-nav-bar title="搜索结果" left-arrow @click-left="$router.back()" />
    <!-- 商品列表 -->
    <div class="goods-list" v-if="list.length">
      <GoodsItem v-for="item in list" :key="item.goods_id" :item="item" />
    </div>
    <div v-else class="empty">
      <img src="@/assets/empty.png" alt="" />
      <p>暂无搜索结果</p>
    </div>
  </div>
</template>

<script>
import { getProList } from '@/api/product'
import GoodsItem from '@/components/GoodsItem.vue'
export default {
  name: 'SearchListPage',
  components: { GoodsItem },
  data () {
    return {
      list: []
    }
  },
  created () {
    this.loadList()
  },
  methods: {
    async loadList () {
      const categoryId = this.$route.query.categoryId || ''
      const goodsName = this.$route.query.goodsName || ''
      const res = await getProList({ categoryId, goodsName, page: 1 })
      this.list = res.data.list || []
    }
  }
}
</script>

<style lang="less" scoped>
.search-list {
  padding-bottom: 50px;
  background-color: #f5f5f5;
  min-height: 100vh;
}
.goods-list {
  padding: 10px;
}
.empty {
  text-align: center;
  padding-top: 100px;
  img { width: 140px; height: 92px; }
  p { color: #999; margin-top: 20px; }
}
</style>
