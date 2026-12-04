import * as nodemailer from 'nodemailer';
import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class EmailService {
  private transporter;

  constructor(private mailerService: MailerService) {
    this.transporter = nodemailer.createTransport({
      host: '0.0.0.0',
      port: 1025,
      // auth: {
      //     user: 'elaka.tech@gmail.com', // SMTP username
      //     pass: 'Azertyuiop1234' // SMTP password
      // }
    });
  }

  async send(email: string, subject: string, content: string) {
    const mailOptions = {
      to: email, // list of receivers
      from: 'from@example.com', // sender address
      subject: subject, // Subject line
      text: content, // plain text body
    };

    await this.transporter.sendMail(mailOptions);
  }

  async sendMail(user: any, code: string) {
    const url = `http://localhost:4200/auth/${user.id}`;
    await this.mailerService.sendMail({
      to: user.email,
      from: 'from@example.com', //process.env.MAILDEV_INCOMING_USER,
      subject: 'Bienvenue sur TalentWave',
      text: `Votre code de verification est: ${code}`,
      html: `<b>Cliquez sur <a href="${url}">ce lien </a> pour se connecter ou entrer ce code : ${code}</b>`,
    });
  }
}
