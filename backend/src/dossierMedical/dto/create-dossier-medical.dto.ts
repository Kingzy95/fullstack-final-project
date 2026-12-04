import { ApiProperty } from '@nestjs/swagger';

export class CreateDossierMedicalDto {
  @ApiProperty()
  patientId?: number | null;

  @ApiProperty()
  patient?: any;

  @ApiProperty()
  historiqueMedical: string;

  @ApiProperty()
  allergies:         string;

  @ApiProperty()
  medicaments:       string;

  @ApiProperty()
  testsLabo:         string;
  
  @ApiProperty()
  imagesMedicales:   string;

  @ApiProperty()
  rapportsConsult:   string;

  @ApiProperty()
  immunisations:     string;

  @ApiProperty()
  lifestyle:         string;

  @ApiProperty()
  infosFamiliales:   string;
}
