import { ApiProperty } from '@nestjs/swagger';

export class CliniqueDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  userId: number;

  @ApiProperty()
  clinicName: string;

  @ApiProperty()
  phone: string;

  @ApiProperty()
  adresseId?: number;
}
