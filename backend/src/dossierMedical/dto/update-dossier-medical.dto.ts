import { ApiProperty } from '@nestjs/swagger';

export class updateDossierMedicalDto {
  @ApiProperty()
  nom: string;

  @ApiProperty()
  adresse: string;

  @ApiProperty()
  ville: string;

  @ApiProperty()
  telephone: string;

  @ApiProperty()
  email: string;
}
