import {
  BadRequestException,
  Body,
  Controller,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserService } from '../../user/service/user.service';
import * as bcryptjs from 'bcryptjs';
import { Request, Response } from 'express';
import {Clinic, Doctor, Patient, User} from '@prisma/client';
import { JwtService } from '@nestjs/jwt';
import { TokenService } from '../service/token.service';
import { AuthService } from '../service/auth.service';
import { EmailService } from '../service/email.service';
import {CreateUserDto} from "../../user/dto/create-user.dto";
import {CreateClinicDto} from "../dto/create-clinic.dto";
import {CreateDoctorDto} from "../dto/create-doctor.dto";
import {CreatePatientDto} from "../dto/create-patient.dto";
import { LoginRequestDto } from '../dto/login-request.dto';
import {DoctorService} from "../../doctor/services/doctor.service";
import {PatientService} from "../../patient/services/patient.service";
import {ClinicService} from "../../clinic/service/clinic.service";
import {Role} from "../models/role.enum";

@ApiTags('Auth')
@Controller()
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly doctorService: DoctorService,
    private readonly patientService: PatientService,
    private readonly clinicService: ClinicService,
    private jwtService: JwtService,
    private tokenService: TokenService,
    private emailService: EmailService,
  ) {}

  /**
   *
   * @param createUserDto
   */
  @Post('register/user')
  async registerUser(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.userService.createUser(createUserDto);
  }

  /**
   *
   * @param createDoctorDto
   */
  @Post('register/doctor')
  async registerDoctor(@Body() createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    const {...userWithoutPasswordConfirm } = createDoctorDto.user;
    const userDto = { ...userWithoutPasswordConfirm, role: Role.DOCTOR };
    const user = await this.userService.createUser(userDto);
    return this.doctorService.createDoctor({ ...createDoctorDto, userId: user.id });
  }

  /**
   *
   * @param createPatientDto
   */
  @Post('register/patient')
  async registerPatient(@Body() createPatientDto: CreatePatientDto): Promise<Patient> {
    const {...userWithoutPasswordConfirm } = createPatientDto.user;
    const userDto = { ...userWithoutPasswordConfirm, role: Role.PATIENT };
    const user = await this.userService.createUser(userDto);
    return this.patientService.createPatient({ ...createPatientDto, userId: user.id });
  }

  /**
   *
   * @param createClinicDto
   */
  @Post('register/clinic')
  async registerClinic(@Body() createClinicDto: CreateClinicDto): Promise<Clinic> {
    const {...userWithoutPasswordConfirm } = createClinicDto.user;
    const userDto = { ...userWithoutPasswordConfirm, role: Role.CLINIC };
    const user = await this.userService.createUser(userDto);
    return this.clinicService.createClinic({ ...createClinicDto, userId: user.id });
  }

  /**
   * 
   * @param body
   * @param response
   */
  @Post('login')
  async login(
    @Body() body: LoginRequestDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    try {
      if (!body.email) {
        throw new BadRequestException("L'email est requis");
      }

      const user = await this.userService.findOne({ email: body.email });

      if (
        !user ||
        !user.email ||
        !(await bcryptjs.compare(body.password, user.password))
      ) {
        throw new BadRequestException(
          "Informations d'identification non valides",
        );
      }

      const token = this.authService.generateSecureRandomNumber().toString();
      const expiry = new Date();
      expiry.setMinutes(expiry.getMinutes() + 10);

      await this.userService.update(user.id, {
        verificationToken: token,
        tokenExpiry: expiry,
      });

      await this.emailService.send(
        user.email,
        'Code de verification',
        `Votre code de verification est ${token}`,
      );

      return {
        id: user.id,
      };
    } catch (error) {
      console.error(error);
      throw new BadRequestException(
        "Une erreur s'est produite lors de la connexion",
      );
    }
  }

  @Post('refresh')
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    try {
      const oldRefreshToken = request.cookies['refresh_token'];

      const { id } = await this.jwtService.verifyAsync(oldRefreshToken);

      const tokenEntity = await this.tokenService.findOne({ id });

      if (!tokenEntity) {
        throw new UnauthorizedException();
      }

      // Sign a new access token
      const accessToken = await this.jwtService.signAsync(
        { id },
        { expiresIn: '1h' },
      );

      // Sign a new refresh token
      const newRefreshToken = await this.jwtService.signAsync(
        { id },
        { expiresIn: '1d' },
      );

      // Delete the old refresh token from the database
      await this.tokenService.delete({ id });

      // Store the new refresh token in the database
      await this.tokenService.createToken({
        token: newRefreshToken,
        userId: id,
        expiredAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });

      // Send the new refresh token in a HttpOnly cookie
      response.cookie('refresh_token', newRefreshToken, {
        httpOnly: true,
        path: '/refresh',
      });

      response.status(200);
      return {
        token: accessToken,
      };
    } catch (e) {
      throw new UnauthorizedException();
    }
  }

  @Post('two-factor')
  async twoFactor(
    @Body('id') id: number,
    @Body('token') token: string,
    @Res({ passthrough: true }) response: Response,
  ) {
    try {
      const user = await this.userService.findOne({ id });

      if (
        !user ||
        !user.verificationToken ||
        user.verificationToken !== token ||
        user.tokenExpiry < new Date()
      ) {
        throw new BadRequestException(
          "Informations d'identification non valides",
        );
      }

      const accessToken = await this.jwtService.signAsync(
        { id },
        { expiresIn: '1d' },
      );
      const refreshToken = await this.jwtService.signAsync({ id });

      const expiredAt = new Date();
      expiredAt.setDate(expiredAt.getDate() + 7);

      await this.tokenService.createToken({
        userId: id,
        token: refreshToken,
        expiredAt,
      });

      response.status(200);
      response.cookie('refresh_token', refreshToken, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, //1 week
        sameSite: 'none', // add this line
        secure: true, // add this line
      });

      return {
        token: accessToken,
      };
    } catch (error) {
      console.error(error);
      throw new BadRequestException(
        "Une erreur s'est produite lors de l'authentification à deux facteurs",
      );
    }
  }

  // @Post('logout')
  // async logout(
  //   @Req() request: Request,
  //   @Res({ passthrough: true }) response: Response,
  // ) {
  //   try {
  //     const refreshToken = request.cookies['refresh_token'];
  //     await this.tokenService.delete({
  //       token: request.cookies['refresh_token'],
  //     });
  //
  //     response.clearCookie('refresh_token');
  //
  //     return {
  //       message: 'success',
  //     };
  //   } catch (error) {
  //     console.error(error);
  //     throw new BadRequestException(
  //       "Une erreur s'est produite lors de la déconnexion",
  //     );
  //   }
  // }

  @Post('logout')
  async logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie('refresh_token');
    return {
      message: 'success',
    };
  }
}
