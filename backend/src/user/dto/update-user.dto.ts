import { CreateUserDto } from './create-user.dto';
import { IntersectionType } from '@nestjs/swagger';

export class UpdateUserDto extends IntersectionType(CreateUserDto) {}
