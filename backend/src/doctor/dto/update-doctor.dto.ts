import {CreateDoctorDto} from "../../auth/dto/create-doctor.dto";
import { IntersectionType } from '@nestjs/swagger';

export class UpdateDoctorDto extends IntersectionType(CreateDoctorDto) {}
