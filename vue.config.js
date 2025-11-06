const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: process.env.VUE_APP_BUILDING_FOR === 'prod'
  ? '/autocalling'
  : '/autocalling-dev',
  // assetsDir: process.env.AUTOCALLING_BUILD_FOR === 'prod'
  // ? '/var/www/html/autocalling-front-dev/'
  // : '/',
  configureWebpack: {
    resolve: {
      fallback:{
        https: require.resolve('https-browserify'),
        http: require.resolve('stream-http'),
        url: require.resolve('url')
      }
    },
  },

})
