module.exports = {
  apps: [
  {
      name: `Autocalling-Frontend-dev`,
      script: 'serve',
      out_file: '/opt/autocalling-frontend/dev/logs/info.log',
      error_file: '/opt/autocalling-frontend/dev/logs/error.log',
      env: {
        PM2_SERVE_PATH: '/opt/autocalling-frontend/dev/',
        PM2_SERVE_PORT: 3011,
        PM2_SERVE_SPA: true,
        PM2_SERVE_HOMEPAGE: '/opt/autocalling-frontend/dev/build/index.html'
      }
  },
  ]
}
