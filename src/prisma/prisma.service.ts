import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { db } from './db.js';

@Injectable()
export class PrismaService implements OnModuleDestroy {
    public readonly orm = db.orm;
    public readonly client = db;

    async onModuleDestroy() {
        await db.close();
    }
}
