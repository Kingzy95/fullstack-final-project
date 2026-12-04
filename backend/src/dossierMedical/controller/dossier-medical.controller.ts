import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { DossierMedicalService } from '../service/dossier-medical.service';
import { CreateDossierMedicalDto } from '../dto/create-dossier-medical.dto';
import { updateDossierMedicalDto } from '../dto/update-dossier-medical.dto';
import { ApiTags } from '@nestjs/swagger';
import { DossierMedical } from '@prisma/client';

@ApiTags('DossierMedical')
@Controller()
export class DossierMedicalController {
  constructor(private DossierMedicalService: DossierMedicalService) {}

  @Post('createDossierMedical')
  create(@Body() createDossierMedicalDto: CreateDossierMedicalDto) {
    return this.DossierMedicalService.create(createDossierMedicalDto);
  }

  @Get('findAllDossierMedical')
  findAll() {
    return this.DossierMedicalService.findAll();
  }

  @Get('dossierMedical/:id')
  async findOne(@Param('id') id: string) {
    let result: Promise<DossierMedical>;
    let Dm = await this.DossierMedicalService.findOne(Number(id))
    try {
      if (Dm.id == parseInt(id)) {
        result = this.DossierMedicalService.findOne(Number(id));
      } else {
        return [];
      }
    } catch (error) {
      console.error(error);
      return error;
    }
    return result;
  }

  @Patch('dossierMedical/:id')
  async update(
    @Param('id') id: string,
    @Body() updateDossierMedicalDto: updateDossierMedicalDto,
  ) {
    let result: DossierMedical;
    let Dm = await this.DossierMedicalService.findOne(Number(id))
    try {
      if (Dm.id == parseInt(id)) {
        result = await this.DossierMedicalService.update(+id, updateDossierMedicalDto);
      } else {
        return [];
      }
    } catch (error) {
      console.error(error);
      return error;
    }
    return result;
  }

  @Delete('dossierMedical/:id')
  async remove(@Param('id') id: string) {
    let result: Promise<DossierMedical>;
    let Dm = await this.DossierMedicalService.findOne(Number(id))
    try {
      if (Dm.id == parseInt(id)) {
        result = this.DossierMedicalService.remove(+id);
      } else {
        return [];
      }
    } catch (error) {
      console.error(error);
      return error;
    }
    return result;
  }
}
