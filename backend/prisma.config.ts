import { PrismaConfig } from '@prisma/config';

export default {
  datasource: {
    url: 'file:./dev.db',
  },
} satisfies PrismaConfig;
