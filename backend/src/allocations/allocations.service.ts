import { Injectable } from '@nestjs/common';
import { CreateAllocationDto } from './dto/create-allocation.dto';
import { UpdateAllocationDto } from './dto/update-allocation.dto';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AllocationsService {
  constructor(private prisma: PrismaService) { }

  create(createAllocationDto: CreateAllocationDto) {
    return this.prisma.allocation.create({
      data: createAllocationDto,
    });
  }

  findAll() {
    return this.prisma.allocation.findMany();
  }

  findOne(id: string) {
    return this.prisma.allocation.findUnique({
      where: { id },
    });
  }

  update(id: string, updateAllocationDto: UpdateAllocationDto) {
    return this.prisma.allocation.update({
      where: { id },
      data: updateAllocationDto,
    });
  }

  remove(id: string) {
    return this.prisma.allocation.delete({
      where: { id },
    });
  }
}
