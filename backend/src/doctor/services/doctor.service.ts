import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {Prisma, Doctor, Clinic} from '@prisma/client';
import { FindDocByIdDto, FindDocDto, FindDocByNameDto } from '../dto/findDoctor.dto';
import {CreateDoctorDto} from "../../auth/dto/create-doctor.dto";

@Injectable()
export class DoctorService {
  constructor(private readonly prisma: PrismaService) {}


  async createDoctor(doctorData: any): Promise<Doctor> {
    try {
      const clinic = await this.prisma.clinic.findUnique({
        where: { id: doctorData.clinicId },
      });

      if (!clinic) {
        throw new Error('Aucune clinique trouvée');
      }

      return await this.prisma.doctor.create({
        data: {
          firstName: doctorData.firstName,
          lastName: doctorData.lastName,
          specialite: doctorData.specialite,
          clinicId: doctorData.clinicId,
          ville: doctorData.ville,
          userId: doctorData.userId,
          photoUrl: doctorData.photoUrl,
        }
      });
    } catch (error) {
      console.error("Erreur lors de la création du Docteur : ", error);
      throw error;
    }
  }

  async findDoctors(searchTerm: string, ville: string): Promise<{ count: number; doctors: Doctor[] }> {
    const doctors = await this.prisma.doctor.findMany({
      where: {
        AND: [
          {
            OR: [
              {
                firstName: {
                  contains: searchTerm,
                  mode: 'insensitive' // This will make the search case-insensitive
                },
              },
              {
                lastName: {
                  contains: searchTerm,
                  mode: 'insensitive' // This will make the search case-insensitive
                }
              },
              {
                specialite: {
                  equals: searchTerm,
                  mode: 'insensitive' // This will make the search case-insensitive
                }
              }
            ],
          },
          {
            ville: {
              equals: ville,
              mode: 'insensitive' // This will make the search case-insensitive
            }
          }
        ]
      },
      include: {
        User: {
          select: {
            id: true,
            email: true,
            phone: true,
            verificationToken: false,
            tokenExpiry: false,
            role: true,
            Adresse: true,
          }
        },
        Clinic: true,
        rendezvous: true,
      }
    });

    const count = await this.prisma.doctor.count({
      where: {
        AND: [
          {
            OR: [
              {
                firstName: {
                  contains: searchTerm,
                  mode: 'insensitive' // This will make the search case-insensitive
                },
              },
              {
                lastName: {
                  contains: searchTerm,
                  mode: 'insensitive' // This will make the search case-insensitive
                }
              },
              {
                specialite: {
                  equals: searchTerm,
                  mode: 'insensitive' // This will make the search case-insensitive
                }
              }
            ],
          },
          {
            ville: {
              equals: ville,
              mode: 'insensitive' // This will make the search case-insensitive
            }
          }
        ]
      },
    });

    return { count, doctors };
  }


  findAll() {
    return this.prisma.doctor.findMany({
      //include: {},
    });
  }

  async findDocById(data: FindDocByIdDto): Promise<Doctor> {
    return this.prisma.doctor.findUnique({
      where: {id: data.id},
      include: {
        User: {
          select: {
            id: true,
            email: true,
            phone: true,
            role: true,
            Adresse: true,
          }
        },
        Clinic: true,
        rendezvous: true,
      }
    })
  }

  async findOne(data: FindDocDto | FindDocByIdDto): Promise<Doctor | null> {
    if ('firstName' in data && data.firstName) {
      return this.prisma.doctor.findFirst({
        where: { firstName: data.firstName },
        include: {
          User: {
            select: {
              id: true,
              email: true,
              phone: true,
              verificationToken: false,
              tokenExpiry: false,
              role: true,
              Adresse: true,
            }
          },
          Clinic: {
            select: {
              clinicName: true,
            }
          }
        }
      });
    } else if ('id' in data && data.id) {
      return this.prisma.doctor.findUnique({
        where: { id: data.id },
      });
    } else {
      throw new Error('Data doit contenir un email ou un id');
    }
  }


  // async findOneByEmail(email: string): Promise<Doctor | null> {
  //   return this.prisma.doctor.findUnique({
  //     where: { email: email },
  //   });
  // }

  async update(id: number, options): Promise<Doctor> {
    return this.prisma.doctor.update({
      where: { id: id },
      data: options,
    });
  }

  async updateReset(params: {
    data: { firstName: string };
    where: { id: number };
  }): Promise<Doctor> {
    const { data, where } = params;
    return this.prisma.doctor.update({
      where,
      data,
    });
  }

  remove(id: number) {
    return this.prisma.doctor.delete({
      where: { id: id },
    });
  }
}
