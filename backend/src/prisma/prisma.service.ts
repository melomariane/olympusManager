import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaMssql } from '@prisma/adapter-mssql';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    // Config para SQL Server Authentication
    const config = {
      server: process.env.DB_SERVER || 'localhost',
      user: process.env.DB_USER || 'tiago',
      password: process.env.DB_PASSWORD || 'SenhaForte123!',
      database: process.env.DB_DATABASE || 'master',
      options: {
        encrypt: false, // Local SQL Server
        trustServerCertificate: true
      }
    };

    const adapter = new PrismaMssql(config);

    super({
      adapter: adapter,
      log: ['error', 'warn'],
    });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('✅ Prisma Conectado Nativamente (SQL Auth com Adapter)');
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
