import { Injectable } from '@nestjs/common';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InvestmentsService {
  constructor(private prisma: PrismaService) { }

  create(createInvestmentDto: CreateInvestmentDto) {
    return this.prisma.investment.create({
      data: createInvestmentDto,
    });
  }

  findAll() {
    return this.prisma.investment.findMany();
  }

  findOne(id: string) {
    return this.prisma.investment.findUnique({
      where: { id },
    });
  }

  update(id: string, updateInvestmentDto: UpdateInvestmentDto) {
    return this.prisma.investment.update({
      where: { id },
      data: updateInvestmentDto,
    });
  }

  remove(id: string) {
    return this.prisma.investment.delete({
      where: { id },
    });
  }
}
