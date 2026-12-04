import { IsEmail, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FindPatientDto {
  @ApiProperty()
  firstName: string;
}

export class FindPatientByIdDto {
  @ApiProperty()
  @IsInt()
  id: number;
}
