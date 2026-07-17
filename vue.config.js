const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: './',
  transpileDependencies: true,
  devServer: {
    proxy: {
      '/api-proxy': {
        target: 'http://smart-shop.itheima.net/',
        changeOrigin: true,
        pathRewrite: { '^/api-proxy': 'index.php?s=/api' }
      }
    }
  }
})
