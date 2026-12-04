import { Module } from '@nestjs/common';
import { AuthService } from './service/auth.service';
import { UserService } from '../user/service/user.service';
import { LocalStrategy } from './strategy/local.strategy';
import { UserModule } from '../user/user.module';
import { AuthController } from './controller/auth.controller';
import { TokenService } from './service/token.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from '../prisma/prisma.service';
import { jwtConstants } from './constant/constants';
import { AuthGuard } from './guards/auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { EmailService } from './service/email.service';
import { MailerModule } from '@nestjs-modules/mailer';
import {DoctorService} from "../doctor/services/doctor.service";
import {PatientService} from "../patient/services/patient.service";
import {ClinicService} from "../clinic/service/clinic.service";

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: '0.0.0.0',
        port: 1025,
      },
      defaults: {
        from: 'from@example.com',
      },
    }),
    PassportModule.register({
      defaultStrategy: 'jwt',
      property: 'user',
      session: false,
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' },
    }),
    UserModule,
  ],
  controllers: [AuthController],
  providers: [
    // {
    //   provide: APP_GUARD,
    //   useClass: AuthGuard,
    // },
    AuthService,
    TokenService,
    PrismaService,
    UserService,
    DoctorService,
    PatientService,
    ClinicService,
    LocalStrategy,
    EmailService,
  ],
  exports: [AuthService, TokenService, AuthService],
})
export class AuthModule {}
