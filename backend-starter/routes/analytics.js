const express = require('express');
const router  = express.Router();

// Simple placeholder – return empty metrics structure
router.get('/', (_req, res) => {
  res.json({ conversations: [], agents: [], daily: [] });
});

// SSE endpoint for live metrics stream
router.get('/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders(); // flush the headers to establish SSE

  // Base metrics
  let metrics = {
    activeConversations: 120,
    escalatedConversations: 15,
    avgResponseTime: 12.4,
    customerSatisfaction: 80
  };

  const interval = setInterval(() => {
    // Simulate some dynamic changes
    metrics.activeConversations += Math.floor(Math.random() * 5) - 2;
    metrics.escalatedConversations += Math.floor(Math.random() * 3) - 1;
    metrics.avgResponseTime = Math.max(5, +(metrics.avgResponseTime + (Math.random() * 1 - 0.5)).toFixed(1));
    metrics.customerSatisfaction = Math.min(100, Math.max(0, metrics.customerSatisfaction + Math.floor(Math.random() * 3) - 1));

    // Ensure they don't go negative
    metrics.activeConversations = Math.max(0, metrics.activeConversations);
    metrics.escalatedConversations = Math.max(0, metrics.escalatedConversations);

    res.write(`data: ${JSON.stringify(metrics)}\n\n`);
  }, 2000); // every 2 seconds

  req.on('close', () => {
    clearInterval(interval);
    res.end();
  });
});

module.exports = router;
