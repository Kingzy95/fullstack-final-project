import {BadRequestException, Injectable} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma, User } from '@prisma/client';
import { FindUserByIdDto, FindUserDto } from '../dto/findUser.dto';
import { CreateUserDto } from '../dto/create-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(data: CreateUserDto ): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const adresse = await this.prisma.adresse.create({
      data: data.adresseId
    });
    const { password_confirm, ...userData } = data;
    return this.prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword,
        adresseId: adresse.id,
      },
    });
  }



  async findOne(data: FindUserDto | FindUserByIdDto): Promise<User | null> {
    if ('email' in data && data.email) {
      return this.prisma.user.findUnique({
        where: { email: data.email },
      });
    } else if ('id' in data && data.id) {
      return this.prisma.user.findUnique({
        where: { id: data.id },
        include: {
          Patients: {
            select: {
              firstName: true,
              lastName: true,
            },
          },
          Doctors: {
            select: {
              firstName: true,
              lastName: true,
            }
          }
        }
      });
    } else {
      throw new Error('Data doit contenir un email ou un id obligatoirement');
    }
  }

  async update(id: number, options): Promise<User> {
    return this.prisma.user.update({
      where: { id: id },
      data: options,
    });
  }

  async updateReset(params: {
    data: { password: string };
    where: { id: number };
  }): Promise<User> {
    const { data, where } = params;
    return this.prisma.user.update({
      where,
      data,
    });
  }

  async deleteUser(where: Prisma.PatientWhereUniqueInput): Promise<User> {
    return this.prisma.user.delete({
      where,
    });
  }
}
