import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma, Reset } from '@prisma/client';

@Injectable()
export class ResetService {
  constructor(private readonly prisma: PrismaService) {}

  async createReset(data: { email: string; token: string }): Promise<Reset> {
    return this.prisma.reset.create({
      data,
    });
  }

  async findOne(userWhereUniqueInput: {
    token: string;
  }): Promise<Reset | null> {
    return this.prisma.reset.findUnique({
      where: userWhereUniqueInput,
    });
  }
}
