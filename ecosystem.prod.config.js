module.exports = {
  apps: [
  {
      name: `Autocalling-Frontend`,
      script: 'serve',
      out_file: '/opt/autocalling-frontend/prod/logs/info.log',
      error_file: '/opt/autocalling-frontend/prod/logs/error.log',
      env: {
        PM2_SERVE_PATH: '/opt/autocalling-frontend/dev/',
        PM2_SERVE_PORT: 3010,
        PM2_SERVE_SPA: true,
        PM2_SERVE_HOMEPAGE: '/opt/autocalling-frontend/prod/build/index.html'
      }
  },
  ]
}
