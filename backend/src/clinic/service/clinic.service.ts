import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma, Clinic } from '@prisma/client';
import {CreateClinicDto} from "../../auth/dto/create-clinic.dto";

@Injectable()
export class ClinicService {
  constructor(private readonly prisma: PrismaService) {}

  async createClinic(clinicData: any): Promise<Clinic> {
    try {
      return await this.prisma.clinic.create({
        data: {
          clinicName: clinicData.clinicName,
          ville: clinicData.ville,
          userId: clinicData.userId,
        }
      });
    } catch (error) {
      console.error("Erreur lors de la création de la clinique : ", error);
      throw error;
    }
  }

  findAll() {
    return this.prisma.clinic.findMany();
  }

  async findOne(id: number): Promise<Clinic> {
    if (isNaN(id)) {
      throw new Error('L\'id fourni n\'est pas un nombre');
    }

    return this.prisma.clinic.findUnique({
      where: {
        id: id
      },
      include: {
        rendezvous: true
      }
    });
  }


  async findOneByName(clinicName: string): Promise<Clinic | null> {
    return this.prisma.clinic.findFirst({
      where: { clinicName: clinicName },
    });
  }

  async update(id: number, options): Promise<Clinic> {
    return this.prisma.clinic.update({
      where: { id: id },
      data: options,
    });
  }

  remove(id: number) {
    return this.prisma.clinic.delete({
      where: { id: id },
    });
  }
}
