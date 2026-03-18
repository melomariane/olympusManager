import { Injectable } from '@nestjs/common';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SchedulesService {
  constructor(private prisma: PrismaService) { }

  private calculateProgress(startDate: string, targetDate: string, actualEndDate?: string): number {
    const start = new Date(startDate).getTime();
    const target = new Date(targetDate).getTime();
    const now = actualEndDate ? new Date(actualEndDate).getTime() : Date.now();

    if (isNaN(start) || isNaN(target) || target <= start) return 0;

    if (actualEndDate) return 100;

    if (now <= start) return 0;
    if (now >= target) return 100;

    const percent = ((now - start) / (target - start)) * 100;
    return Math.min(100, Math.max(0, Math.round(percent)));
  }

  private determineStatus(progressPercent: number, actualEndDate?: string): string {
    if (actualEndDate || progressPercent >= 100) return 'Concluído';
    if (progressPercent > 0) return 'Em andamento';
    return 'Pendente';
  }

  create(createScheduleDto: CreateScheduleDto) {
    const progressPercent = this.calculateProgress(createScheduleDto.startDate, createScheduleDto.targetDate, createScheduleDto.actualEndDate);
    const status = this.determineStatus(progressPercent, createScheduleDto.actualEndDate);

    const data: any = {
      ...createScheduleDto,
      progressPercent,
      status,
      subtasks: createScheduleDto.subtasks ? {
        create: createScheduleDto.subtasks.map((s) => ({
          name: s.name,
          status: s.status || 'Pendente',
          startDate: s.startDate ? new Date(s.startDate) : undefined,
          endDate: s.endDate ? new Date(s.endDate) : undefined,
        })),
      } : undefined,
    };

    return this.prisma.schedule.create({
      data,
    });
  }

  findAll() {
    return this.prisma.schedule.findMany({
      include: {
        subtasks: true,
      },
    });
  }

  findOne(id: string) {
    return this.prisma.schedule.findUnique({
      where: { id },
      include: {
        subtasks: true,
      },
    });
  }

  update(id: string, updateScheduleDto: UpdateScheduleDto) {
    const data = { ...updateScheduleDto } as any;

    if (updateScheduleDto.startDate && updateScheduleDto.targetDate) {
      const progressPercent = this.calculateProgress(updateScheduleDto.startDate, updateScheduleDto.targetDate, updateScheduleDto.actualEndDate);
      data.progressPercent = progressPercent;
      data.status = this.determineStatus(progressPercent, updateScheduleDto.actualEndDate);
    }

    if (updateScheduleDto.subtasks) {
      // Replace existing subtasks with the provided list
      data.subtasks = {
        deleteMany: {},
        create: updateScheduleDto.subtasks.map((s) => ({
          name: s.name,
          status: s.status || 'Pendente',
          startDate: s.startDate ? new Date(s.startDate) : undefined,
          endDate: s.endDate ? new Date(s.endDate) : undefined,
        })),
      };
    }

    return this.prisma.schedule.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.schedule.delete({
      where: { id },
    });
  }
}
