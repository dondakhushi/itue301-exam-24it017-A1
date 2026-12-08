import { performance } from 'node:perf_hooks';

export default function requestLogger(req, res, next) {
  const startedAt = performance.now();

  res.on('finish', () => {
    const elapsedMs = performance.now() - startedAt;
    console.info(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${elapsedMs.toFixed(2)}ms`,
    );
  });

  next();
}
