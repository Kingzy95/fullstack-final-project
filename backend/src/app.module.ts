import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ResetModule } from './reset/reset.module';
import { DoctorModule } from './doctor/doctor.module';
import { ClinicModule } from './clinic/clinic.module';
import { DossierMedicalModule } from './dossierMedical/dossier-medical.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
    }),
    UserModule,
    AuthModule,
    ResetModule,
    DoctorModule,
    ClinicModule,
    DossierMedicalModule
  ],
})
export class AppModule {}
