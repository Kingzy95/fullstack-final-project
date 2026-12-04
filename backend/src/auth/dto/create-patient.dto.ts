import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { CreateUserDto } from '../../user/dto/create-user.dto';
import {ApiProperty} from "@nestjs/swagger";

export class CreatePatientDto {
    @ApiProperty()
    readonly user: CreateUserDto;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly firstName: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly lastName: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    readonly dossierMedicalId: number;
}
