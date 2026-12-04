import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import {ApiProperty} from "@nestjs/swagger";

export class CreateAdresseDto {

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    rue: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    ville: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    codePostal: string;

    @IsNumber()
    @IsNotEmpty()
    @ApiProperty()
    latitude: number;

    @IsNumber()
    @IsNotEmpty()
    @ApiProperty()
    longitude: number;
}
