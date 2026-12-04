import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma, DossierMedical } from '@prisma/client';

@Injectable()
export class DossierMedicalService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.DossierMedicalCreateInput): Promise<DossierMedical> {
    console.log(data);
    return this.prisma.dossierMedical.create({
      data,
    });
  }

  findAll() {
    return this.prisma.dossierMedical.findMany({});
  }
  async findOne(id: number): Promise<DossierMedical> {
    return this.prisma.dossierMedical.findFirst({
      // where: { id: id },
      // include: {
      //   rendezvous: true,
      // },
    });
  }

  // async findOneByName(nom: string): Promise<DossierMedical | null> {
    
  // }

  async update(id: number, options): Promise<DossierMedical> {
    return this.prisma.dossierMedical.update({
      where: { id: id },
      data: options,
    });
  }

  remove(id: number) {
    return this.prisma.dossierMedical.delete({
      where: { id: id },
    });
  }
}
