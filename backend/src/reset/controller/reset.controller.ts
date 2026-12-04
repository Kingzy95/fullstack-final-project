import {
  BadRequestException,
  Body,
  Controller,
  NotFoundException,
  Post,
} from '@nestjs/common';
import { ResetService } from '../service/reset.service';
import { MailerService } from '@nestjs-modules/mailer';
import { UserService } from '../../user/service/user.service';
import * as bcryptjs from 'bcryptjs';
import { ApiProperty, ApiTags } from '@nestjs/swagger';
import { CreateResetDto } from '../dto/create-reset.dto';
import { FindResetDto } from '../dto/find-reset.dto';
import { DoctorService } from '../../doctor/services/doctor.service';

@Controller()
@ApiTags('Reset')
export class ResetController {
  constructor(
    private resetService: ResetService,
    private mailerService: MailerService,
    private userService: UserService,
    private medecinService: DoctorService,
  ) {}
  @ApiProperty()
  @Post('user/forgot')
  async forgotUser(@Body('email') email: string) {
    const token = Math.random().toString(20).substring(2, 12);

    await this.resetService.createReset({
      email,
      token,
    });

    const url = `http://localhost:4200/reset/${token}`;

    await this.mailerService.sendMail({
      to: email,
      subject: 'Réinitialiser votre mot de passe',
      html: `Cliquez <a href="${url}">ici</a> pour réinitialiser votre mot de passe !`,
    });

    return {
      message: 'Vérifiez votre boîte mail',
    };
  }

  @Post('reset')
  async reset(
    @Body('token') token: string,
    @Body('password') password: string,
    @Body('password_confirm') password_confirm: string,
  ) {
    if (password !== password_confirm) {
      throw new BadRequestException('Les mots de passe ne correspondent pas');
    }

    const reset = await this.resetService.findOne({ token });

    const user = await this.userService.findOne({ email: reset.email });

    if (!user) {
      throw new NotFoundException('Aucun utilisateur trouvé');
    }

    await this.userService.updateReset({
      where: { id: Number(user.id) },
      data: { password: await bcryptjs.hash(password, 12) },
    });

    return {
      message: 'success',
    };
  }

  // @ApiProperty()
  // @Post('doctor/forgot')
  // async forgotDoctor(@Body() createResetDto: CreateResetDto) {
  //   const token = Math.random().toString(20).substring(2, 12);
  //
  //   createResetDto.token = token; // Assigne la valeur du token au DTO
  //
  //   await this.resetService.createReset(createResetDto);
  //
  //   const url = `http://localhost:4200/reset/${token}`;
  //
  //   await this.mailerService.sendMail({
  //     to: createResetDto.email,
  //     subject: 'Réinitialiser votre mot de passe',
  //     html: `Cliquez <a href="${url}">ici</a> pour réinitialiser votre mot de passe !`,
  //   });
  //
  //   return {
  //     message: 'Vérifiez votre boîte mail',
  //   };
  // }
  //
  // @Post('doctor/reset')
  // async resetDoctor(
  //   @Body() findResetDto: FindResetDto,
  //   @Body('motDePasse') motDePasse: string,
  //   @Body('password_confirm') password_confirm: string,
  // ) {
  //   if (motDePasse !== password_confirm) {
  //     throw new BadRequestException('Les mots de passe ne correspondent pas');
  //   }
  //
  //   const reset = await this.resetService.findOne(findResetDto);
  //
  //   const user = await this.medecinService.findOneByEmail(reset.email);
  //
  //   if (!user) {
  //     throw new NotFoundException('Aucun utilisateur trouvé');
  //   }
  //
  //   await this.medecinService.updateReset({
  //     where: { id: Number(user.id) },
  //     data: { motDePasse: await bcryptjs.hash(motDePasse, 12) },
  //   });
  //
  //   return {
  //     message: 'success',
  //   };
  // }
}
