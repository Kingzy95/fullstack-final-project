import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { PatientService } from '../services/patient.service';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { UpdatePatientDto } from '../dto/update-patient.dto';

@Controller()
@ApiTags('Medecins')
export class PatientController {
  constructor(
    private patientService: PatientService,
    private jwtService: JwtService,
  ) {}

  // @Get('doctor')
  // async user(@Req() request: Request) {
  //   try {
  //     const accessToken = request.headers.authorization.replace('Bearer', '');
  //
  //     const { id } = await this.jwtService.verifyAsync(accessToken);
  //
  //     const { password, ...data } = await this.medecinService.findOne({ id });
  //
  //     return data;
  //   } catch (e) {
  //     throw new UnauthorizedException();
  //   }
  // }

  @Get('allPatients')
  findAll() {
    return this.patientService.findAll();
  }

  @Get('findPatient/:id')
  findOne(@Param('id') id: number) {
    return this.patientService.findOne({ id: id });
  }

  @Patch('updaptePatient/:id')
  update(@Param('id') id: string, @Body() updateMedecinDto: UpdatePatientDto) {
    return this.patientService.update(+id, updateMedecinDto);
  }

  @Delete('deletePatient/:id')
  remove(@Param('id') id: string) {
    return this.patientService.deletePatient(+id);
  }
}
