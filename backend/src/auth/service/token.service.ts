import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma, TokenUser } from '@prisma/client';

@Injectable()
export class TokenService {
  constructor(protected readonly prisma: PrismaService) {}

  async createToken(data: {
    expiredAt: Date;
    userId: number;
    token: string;
  }): Promise<TokenUser> {
    return this.prisma.tokenUser.create({
      data,
    });
  }

  async findOne(
    tokenPatientWhereUniqueInput: Prisma.TokenUserWhereUniqueInput,
  ): Promise<TokenUser | null> {
    return this.prisma.tokenUser.findUnique({
      where: tokenPatientWhereUniqueInput,
    });
  }

  async delete(where) {
    return this.prisma.tokenUser.deleteMany({ where });
  }
}
