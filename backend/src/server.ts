import 'dotenv/config';
import app from './app';
import { env } from './config/env';
import { prisma } from './config/db';

async function main() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');
  } catch (err) {
    console.error('❌ Database connection failed:', err);
    process.exit(1);
  }

  const server = app.listen(env.PORT, () => {
    console.log(`🚀 Server listening on http://localhost:${env.PORT}`);
    console.log(`   Environment: ${env.NODE_ENV}`);
  });

  process.on('SIGTERM', () => {
    server.close(() => {
      prisma.$disconnect();
      console.log('Server closed');
    });
  });
}

main();
