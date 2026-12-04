import {IsEmail, IsNumber} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FindDocDto {
  @ApiProperty()
  firstName: string;
}

export class FindDocByIdDto {
  @ApiProperty()
  @IsNumber()
  id: number;
}

export class FindDocByNameDto {
  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string
}