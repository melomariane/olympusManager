import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ClientsModule } from './clients/clients.module';
import { ProjectsModule } from './projects/projects.module';
import { SchedulesModule } from './schedules/schedules.module';
import { InvestmentsModule } from './investments/investments.module';
import { FinancesModule } from './finances/finances.module';
import { AllocationsModule } from './allocations/allocations.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ClientsModule,
    ProjectsModule,
    SchedulesModule,
    InvestmentsModule,
    FinancesModule,
    AllocationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
