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

  async create(createScheduleDto: CreateScheduleDto) {
    const { projectId, macro, process, ...taskData } = createScheduleDto;

    let parentId: string | undefined = undefined;

    // 1. Lidar com o Macro Processo (Nível 1)
    if (macro && macro.name) {
      let macroEntity = await this.prisma.schedule.findFirst({
        where: { projectId, milestone: macro.name, parentId: null }
      });

      if (!macroEntity) {
        macroEntity = await this.prisma.schedule.create({
          data: {
            projectId,
            milestone: macro.name,
            category: 'Macro Processo',
            startDate: macro.startDate ? new Date(macro.startDate) : new Date(taskData.startDate),
            targetDate: macro.targetDate ? new Date(macro.targetDate) : new Date(taskData.targetDate),
            status: macro.status || 'Pendente',
            edt: '1' // Simplificado, idealmente seria calculado
          }
        });
      }
      parentId = macroEntity.id;

      // 2. Lidar com o Processo (Nível 2)
      if (process && process.name) {
        let processEntity = await this.prisma.schedule.findFirst({
          where: { projectId, milestone: process.name, parentId: macroEntity.id }
        });

        if (!processEntity) {
          processEntity = await this.prisma.schedule.create({
            data: {
              projectId,
              milestone: process.name,
              category: 'Processo',
              startDate: process.startDate ? new Date(process.startDate) : new Date(taskData.startDate),
              targetDate: process.targetDate ? new Date(process.targetDate) : new Date(taskData.targetDate),
              status: process.status || 'Pendente',
              parentId: macroEntity.id,
              edt: '1.1'
            }
          });
        }
        parentId = processEntity.id;
      }
    }

    // 3. Criar a Tarefa Final (Nível 3)
    const calculatedProgress = this.calculateProgress(taskData.startDate, taskData.targetDate, taskData.actualEndDate);
    const calculatedStatus = this.determineStatus(calculatedProgress, taskData.actualEndDate);

    const progressPercent = taskData.progressPercent !== undefined ? taskData.progressPercent : calculatedProgress;
    const status = taskData.status || calculatedStatus;

    const data: any = {
      ...taskData,
      projectId,
      parentId,
      progressPercent,
      status,
      startDate: new Date(taskData.startDate),
      targetDate: new Date(taskData.targetDate),
      actualEndDate: taskData.actualEndDate ? new Date(taskData.actualEndDate) : undefined,
      subtasks: taskData.subtasks ? {
        create: taskData.subtasks.map((s) => ({
          name: s.name,
          description: s.description,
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

    // Se datas forem enviadas, mas status NÃO for, recalculamos
    if (updateScheduleDto.startDate && updateScheduleDto.targetDate && !updateScheduleDto.status) {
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
          description: s.description,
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
