import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) { }

  async create(createProjectDto: CreateProjectDto) {
    const existing = await this.prisma.project.findFirst({
      where: { name: createProjectDto.name }
    });

    if (existing) {
      throw new BadRequestException('Já existe um projeto com este nome.');
    }

    return this.prisma.project.create({
      data: createProjectDto,
    });
  }

  findAll() {
    return this.prisma.project.findMany({
      include: {
        client: true,
        schedules: true,
        investments: true,
        finances: true,
        allocations: true,
      },
    });
  }

  findOne(id: string) {
    return this.prisma.project.findUnique({
      where: { id },
      include: {
        client: true,
        schedules: true,
        investments: true,
        finances: true,
        allocations: true,
      },
    });
  }

  update(id: string, updateProjectDto: UpdateProjectDto) {
    const { ...data } = updateProjectDto;
    return this.prisma.project.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.project.delete({
      where: { id },
    });
  }
}
