module.exports = {
  apps: [{
    name: 'bull-board',
    script: './index.js',
    cwd: '/home/vilenarios/turbo/bull-board',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '256M',
    env: {
      NODE_ENV: 'production',
      BULL_BOARD_PORT: '3002',
    },
    error_file: '/home/vilenarios/.pm2/logs/bull-board-error.log',
    out_file: '/home/vilenarios/.pm2/logs/bull-board-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    time: true
  }]
};
