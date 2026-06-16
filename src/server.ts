import app from './app';
import config from './config/env';

const server = app.listen(config.port, () => {
  console.log(`Server running on port ${config.port} (${config.nodeEnv})`);
});

process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
