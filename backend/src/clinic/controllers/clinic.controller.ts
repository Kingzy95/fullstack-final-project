import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ClinicService } from '../service/clinic.service';
import { UpdateCliniqueDto } from '../dto/update-clinique.dto';
import { CliniqueDto } from '../dto/clinique.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Clinique')
@Controller()
export class ClinicController {
  constructor(private cliniqueService: ClinicService) {}


  @Get('findAllClinics')
  findAll() {
    return this.cliniqueService.findAll();
  }

  @Get('clinic/:id')
  findOne(@Param('id') id: string) {
    return this.cliniqueService.findOne(Number(id));
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCliniqueDto: UpdateCliniqueDto,
  ) {
    return this.cliniqueService.update(+id, updateCliniqueDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cliniqueService.remove(+id);
  }
}
