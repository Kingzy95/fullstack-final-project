import { ApiProperty } from '@nestjs/swagger';
export class CreateResetDto {
  @ApiProperty()
  email: string;
  @ApiProperty()
  token: string;
}
