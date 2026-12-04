import { ApiProperty } from '@nestjs/swagger';

export class FindResetDto {
  @ApiProperty()
  token: string;
}
