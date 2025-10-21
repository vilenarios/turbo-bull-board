# Turbo Bull Board

Real-time monitoring dashboard for BullMQ queues in the Turbo service stack.

## Overview

This standalone Express application provides a web-based UI for monitoring and managing BullMQ job queues across the Turbo payment and upload services.

## Features

- Real-time job queue monitoring
- View pending, active, completed, and failed jobs
- Retry failed jobs
- Inspect job data and error details
- Clean up old jobs
- Monitor queue health and performance

## Quick Start

```bash
# Install dependencies
npm install

# Start the dashboard
npm start

# Or use PM2 for production
pm2 start ecosystem.config.js
```

The dashboard will be available at: `http://localhost:3002/`

## Configuration

The dashboard monitors the following queues:

**Payment Service (Redis port 6380):**
- `payment-pending-tx` - Cryptocurrency transaction confirmation
- `payment-admin-credit` - Bulk credit operations

**Upload Service (Redis port 6381):**
- Coming in Phase 2

## Environment Variables

```bash
PORT=3002                    # Dashboard HTTP port
PAYMENT_REDIS_HOST=localhost # Payment service Redis host
PAYMENT_REDIS_PORT=6380      # Payment service Redis port
UPLOAD_REDIS_HOST=localhost  # Upload service Redis host (future)
UPLOAD_REDIS_PORT=6381       # Upload service Redis port (future)
```

## Architecture

```
┌─────────────────────────────────────────┐
│         Bull Board Dashboard            │
│         (Express + @bull-board)         │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Payment Queues (port 6380)        │ │
│  │  - payment-pending-tx             │ │
│  │  - payment-admin-credit           │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Upload Queues (port 6381)         │ │
│  │  - Coming in Phase 2              │ │
│  └───────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

## Security

**IMPORTANT:** This dashboard has no authentication by default.

For production use:
- Run behind nginx with basic auth
- Use SSH tunnel for remote access
- Restrict access with firewall rules
- Consider adding authentication middleware

## PM2 Configuration

The included `ecosystem.config.js` configures PM2 for production deployment:

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 logs bull-board
```

## Dependencies

- `express` - Web server
- `@bull-board/express` - Bull Board Express adapter
- `@bull-board/api` - Bull Board core
- `bullmq` - BullMQ client library
- `ioredis` - Redis client

## License

Copyright (C) 2024 - All Rights Reserved

## Support

For issues or questions, see the main Turbo service repositories.
