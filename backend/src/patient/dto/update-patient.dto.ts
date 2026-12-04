import {CreatePatientDto} from "../../auth/dto/create-patient.dto";
import { IntersectionType } from '@nestjs/swagger';

export class UpdatePatientDto extends IntersectionType(CreatePatientDto) {}
