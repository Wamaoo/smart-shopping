<template>
  <div class="search">
    <van-search v-model="keyword" shape="round" background="#f1f1f2" placeholder="请输入搜索关键词"
      @search="onSearch" @cancel="$router.back()" show-action />
    <!-- 搜索历史 -->
    <div class="history" v-if="historyList.length">
      <div class="title">
        <span>搜索历史</span>
        <van-icon name="delete" @click="clearHistory" />
      </div>
      <div class="list">
        <van-tag v-for="item in historyList" :key="item" @click="goSearch(item)" plain>{{ item }}</van-tag>
      </div>
    </div>
  </div>
</template>

<script>
import { getHistoryList, setHistoryList } from '@/utils/storage'
export default {
  name: 'SearchPage',
  data () {
    return {
      keyword: '',
      historyList: getHistoryList()
    }
  },
  methods: {
    onSearch (val) {
      if (!val.trim()) return
      const list = [val, ...this.historyList.filter(item => item !== val)]
      this.historyList = list.slice(0, 10)
      setHistoryList(this.historyList)
      this.$router.push('/searchlist?goodsName=' + val)
    },
    goSearch (val) {
      this.$router.push('/searchlist?goodsName=' + val)
    },
    clearHistory () {
      this.historyList = []
      setHistoryList([])
    }
  }
}
</script>

<style lang="less" scoped>
.history {
  padding: 10px 16px;
  .title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    margin-bottom: 10px;
    .van-icon {
      font-size: 18px;
    }
  }
  .list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
}
</style>
