import { ApiProperty } from '@nestjs/swagger';

export class UpdateCliniqueDto {
  @ApiProperty()
  firstName?: string;

  @ApiProperty()
  lastName?: string;

  @ApiProperty()
  adresseId?: number;

  @ApiProperty()
  phone?: string;
}
