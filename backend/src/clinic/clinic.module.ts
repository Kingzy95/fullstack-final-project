import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ClinicController } from './controllers/clinic.controller';
import { ClinicService } from './service/clinic.service';

@Module({
  controllers: [ClinicController],
  providers: [PrismaService, ClinicService],
  exports: [ClinicService],
})
export class ClinicModule {}
