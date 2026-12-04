import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Patient} from '@prisma/client';
import { FindPatientByIdDto, FindPatientDto } from '../dto/findPatient.dto';

@Injectable()
export class PatientService {
  constructor(private readonly prisma: PrismaService) {}

  async createPatient(patientData: any): Promise<Patient> {
    try {
      return await this.prisma.patient.create({
        data: {
          firstName: patientData.firstName,
          lastName: patientData.lastName,
          User: {
            connect: {
              id: patientData.userId
            }
          },
          dossierMedical: {
            create: {
              historiqueMedical: "",
              allergies: "",
              medicaments: "",
              testsLabo: "",
              imagesMedicales: "",
              rapportsConsult: "",
              immunisations: "",
              lifestyle: "",
              infosFamiliales: "",
            }
          },
        }
      });
    } catch (error) {
      console.error("Erreur lors de la création du patient : ", error);
      throw error;
    }
  }


  findAll() {
    return this.prisma.patient.findMany({
      include: {},
    });
  }
  async findOne(data: FindPatientDto | FindPatientByIdDto): Promise<Patient | null> {
    if ('firstName' in data && data.firstName) {
      return this.prisma.patient.findFirst({
        where: { firstName: data.firstName },
      });
    } else if ('id' in data && data.id) {
      return this.prisma.patient.findUnique({
        where: { id: data.id },
      });
    } else {
      throw new Error('Data doit contenir un email ou un id');
    }
  }

  // async findOneByEmail(email: string): Promise<Patient | null> {
  //   return this.prisma.patient.findUnique({
  //     where: { email: email },
  //   });
  // }

  async update(id: number, options): Promise<Patient> {
    return this.prisma.patient.update({
      where: { id: id },
      data: options,
    });
  }

  async updateReset(params: {
    data: { firstName: string };
    where: { id: number };
  }): Promise<Patient> {
    const { data, where } = params;
    return this.prisma.patient.update({
      where,
      data,
    });
  }

  async deletePatient(patientId: number): Promise<void> {
    await this.prisma.patient.delete({
      where: { id: patientId },
      include: { dossierMedical: true },
    });
  }

}
