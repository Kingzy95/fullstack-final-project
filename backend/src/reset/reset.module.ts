import { Module } from '@nestjs/common';
import { ResetController } from './controller/reset.controller';
import { ResetService } from './service/reset.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { UserModule } from '../user/user.module';
import { PrismaService } from '../prisma/prisma.service';
import { DoctorService } from '../doctor/services/doctor.service';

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
    UserModule,
  ],
  controllers: [ResetController],
  providers: [ResetService, PrismaService, DoctorService],
})
export class ResetModule {}
