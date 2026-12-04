import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { DossierMedicalController } from './controller/dossier-medical.controller';
import { DossierMedicalService } from './service/dossier-medical.service';

@Module({
  imports: [
    
  ],
  controllers: [DossierMedicalController],
  providers: [PrismaService, DossierMedicalService],
  exports: [],
})
export class DossierMedicalModule {}
