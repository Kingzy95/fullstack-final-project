import { CreateResetDto } from './create-reset.dto';
import { IntersectionType } from '@nestjs/swagger';

export class UpdateResetDto extends IntersectionType(CreateResetDto) {}
