import { IsEmail, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FindUserDto {
  @ApiProperty()
  @IsEmail()
  email: string;
}

export class FindUserByIdDto {
  @ApiProperty()
  @IsInt()
  id: number;
}
