import {
  Body,
  Controller,
  Delete,
  Get,
  Param, ParseIntPipe,
  Patch,
  Post, Query,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { DoctorService } from '../services/doctor.service';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { UpdateDoctorDto } from '../dto/update-doctor.dto';
import {Doctor} from "@prisma/client";

@Controller('doctors')
@ApiTags('Doctors')
export class DoctorController {
  constructor(
    private doctorService: DoctorService,
  ) {}

  @Get('search')
  async searchDoctors(@Query('term') searchTerm: string, @Query('ville') ville: string): Promise<{ count: number; doctors: Doctor[] }> {
    return this.doctorService.findDoctors(searchTerm, ville);
  }

  @Get('allDoctors')
  findAll() {
    return this.doctorService.findAll();
  }

  @Get('findDocByName/:firstName')
  findOne(@Param('firstName') firstName: string) {
    return this.doctorService.findOne({ firstName: firstName });
  }

  @Get('findDocById/:id')
  findDocById(@Param('id', ParseIntPipe) id: number) {
    return this.doctorService.findDocById({ id: id });
  }


  @Patch('updapteDoctor/:id')
  update(@Param('id', ParseIntPipe) id: string, @Body() updateMedecinDto: UpdateDoctorDto) {
    return this.doctorService.update(+id, updateMedecinDto);
  }

  @Delete('deleteDoctor/:id')
  remove(@Param('id') id: string) {
    return this.doctorService.remove(+id);
  }
}
