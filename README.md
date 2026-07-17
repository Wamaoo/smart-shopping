# 智慧商城 (Smart Shopping)

基于 Vue 2 的移动端电商项目，使用 Vant UI 组件库，对接黑马程序员商城 API。

## 技术栈

| 技术 | 用途 |
|------|------|
| Vue 2 | 前端框架 |
| Vue Router 3 | 路由管理 |
| Vuex 3 | 状态管理 |
| Vant 2.x | 移动端 UI 组件库 |
| Axios | HTTP 请求 |
| Less | CSS 预处理器 |
| Vue CLI 5 | 项目构建 |
| postcss-px-to-viewport | 移动端视口适配 |

## 功能模块

- **首页** — 轮播图、分类导航、"猜你喜欢"商品推荐
- **分类页** — 左右栏分类浏览，点击进入搜索结果
- **购物车** — 商品列表、全选/反选、数量增减、编辑/删除、结算
- **个人中心** — 用户信息、资产展示、订单入口、退出登录
- **登录注册** — 图形验证码 → 短信验证码 → 手机号登录
- **商品搜索** — 关键词搜索 + 搜索历史本地存储
- **商品详情** — 图片轮播、价格展示、加入购物车
- **订单流程** — 确认订单 → 提交订单 → 订单列表
- **路由鉴权** — 未登录用户访问订单等页面自动跳转登录

## 项目结构

```
src/
├── api/            # API 接口封装
│   ├── home.js     # 首页
│   ├── category.js # 分类
│   ├── product.js  # 商品
│   ├── cart.js     # 购物车
│   ├── login.js    # 登录
│   ├── order.js    # 订单
│   ├── user.js     # 用户
│   └── address.js  # 收货地址
├── components/     # 通用组件
│   ├── GoodsItem.vue
│   ├── CountBox.vue
│   └── OrderListItem.vue
├── router/         # 路由配置
├── store/          # Vuex 状态管理
│   ├── modules/
│   │   ├── user.js
│   │   └── cart.js
├── utils/          # 工具函数
│   ├── request.js  # Axios 实例 + 拦截器
│   ├── storage.js  # localStorage 封装
│   └── vant-ui.js  # Vant 按需注册
├── views/          # 页面
│   ├── layout/     # 底部 Tab 布局
│   ├── login/
│   ├── search/
│   ├── pay/
│   ├── prodetail/
│   └── myorder/
├── mixins/         # 混入
├── styles/         # 全局样式
└── assets/         # 静态资源
```

## 快速开始

```bash
# 安装依赖
yarn install

# 启动开发服务器（默认 http://localhost:8080）
yarn serve

# 构建生产版本
yarn build
```

开发服务器已配置代理转发 API 请求，无需担心跨域问题。

## API 接口

项目对接黑马程序员智慧商城 API，基地址为 `http://smart-shop.itheima.net/index.php?s=/api`。

## 浏览器支持

现代移动端浏览器，建议使用 Chrome DevTools 移动端模式预览。
