import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { CreateUserDto } from '../../user/dto/create-user.dto';
import {ApiProperty} from "@nestjs/swagger";

export class CreateClinicDto {
    @ApiProperty()
    readonly user: CreateUserDto;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly clinicName: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly ville: string;
}
