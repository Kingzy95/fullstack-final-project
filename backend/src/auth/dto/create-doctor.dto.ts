import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { CreateUserDto } from "../../user/dto/create-user.dto";
import {ApiProperty} from "@nestjs/swagger";

export class CreateDoctorDto {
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
    @IsNotEmpty()
    @ApiProperty()
    readonly specialite: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly ville: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    readonly clinicId: number;
}
