const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: './', // 之后yarn build,如果不改这个，必须放到浏览器的根目录，加了这个之后，放到哪里都可以运行
  transpileDependencies: true
})
