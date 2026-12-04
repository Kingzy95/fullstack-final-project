import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Role } from '../../auth/models/role.enum';
import {CreateAdresseDto} from "./adresse.dto";
import { Type } from 'class-transformer';


export class CreateUserDto {
  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @ApiProperty()
  @IsNotEmpty()
  password_confirm: string;

  @ApiProperty()
  @IsString()
  phone: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  verificationToken?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  tokenExpiry?: Date;

  @ApiProperty({ enum: Role })
  @IsEnum(Role)
  role: Role;

  @ApiProperty()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateAdresseDto)
  readonly adresseId: CreateAdresseDto
}

export class FindUserDto {
  @IsEmail()
  email: string;
}

export class FindUserByIdDto {
  @IsInt()
  id: number;
}
