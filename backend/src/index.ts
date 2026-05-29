import { createApp } from './app';
import { env } from './config/env';

function bootstrap(): void {
  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`Server listening on port ${env.port} in ${env.nodeEnv} mode`);
  });

  const shutdown = (signal: string): void => {
    console.log(`Received ${signal}, shutting down gracefully`);
    server.close(() => process.exit(0));
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap();