import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

export const GetPrismaService: () => PrismaService = () => null;

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
