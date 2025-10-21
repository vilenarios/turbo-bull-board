const { createBullBoard } = require('@bull-board/api');
const { BullMQAdapter } = require('@bull-board/api/bullMQAdapter');
const { ExpressAdapter } = require('@bull-board/express');
const { Queue } = require('bullmq');
const express = require('express');

const app = express();
const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath('/');

// Payment Service Queues (Redis on port 6380)
const paymentConnection = {
  host: 'localhost',
  port: 6380,
  maxRetriesPerRequest: null,
};

const paymentQueues = [
  new Queue('payment-pending-tx', { connection: paymentConnection }),
  new Queue('payment-admin-credit', { connection: paymentConnection }),
];

// Upload Service Queues (Redis on port 6381) - Will add these later
const uploadConnection = {
  host: 'localhost',
  port: 6381,
  maxRetriesPerRequest: null,
};

// Uncomment when upload service is migrated:
// const uploadQueues = [
//   new Queue('upload-plan-bundle', { connection: uploadConnection }),
//   new Queue('upload-prepare-bundle', { connection: uploadConnection }),
//   new Queue('upload-post-bundle', { connection: uploadConnection }),
//   new Queue('upload-seed-bundle', { connection: uploadConnection }),
//   new Queue('upload-finalize-upload', { connection: uploadConnection }),
//   new Queue('upload-optical-post', { connection: uploadConnection }),
//   new Queue('upload-new-data-item', { connection: uploadConnection }),
//   new Queue('upload-unbundle-bdi', { connection: uploadConnection }),
//   new Queue('upload-put-offsets', { connection: uploadConnection }),
// ];

const allQueues = [...paymentQueues]; // , ...uploadQueues];

createBullBoard({
  queues: allQueues.map(q => new BullMQAdapter(q)),
  serverAdapter,
});

app.use('/', serverAdapter.getRouter());

const PORT = process.env.BULL_BOARD_PORT || 3002;
app.listen(PORT, () => {
  console.log(`Bull Board running at http://localhost:${PORT}/`);
  console.log(`Monitoring ${allQueues.length} queues:`);
  allQueues.forEach(q => console.log(`  - ${q.name}`));
});
