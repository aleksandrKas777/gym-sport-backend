import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

dotenvExpand.expand(dotenv.config({ quiet: true }));

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
