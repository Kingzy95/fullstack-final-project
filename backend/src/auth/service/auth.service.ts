import { BadRequestException, Injectable } from '@nestjs/common';
import { UserService } from '../../user/service/user.service';
import { Prisma, User } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as crypto from 'crypto';
import {
  FindUserByIdDto,
  FindUserDto,
} from '../../user/dto/create-user.dto';
import { LoginRequestDto } from '../dto/login-request.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user && await bcrypt.compare(password, user.password)) {
      return user;
    }
    return null;
  }


  generateSecureRandomNumber() {
    const buffer = crypto.randomBytes(4);
    const randomNumber = buffer.readUInt32BE(0);
    return (randomNumber % 900000) + 100000;
  }
}
