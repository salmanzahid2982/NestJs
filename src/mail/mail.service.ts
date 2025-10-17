// src/mail/mail.service.ts
import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { User } from 'src/users/users.schema';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  /**
   * Send a welcome/confirmation email
   */
  async sendUserWelcome(user: User, token: string): Promise<void> {
    const confirmationUrl = `https://example.com/auth/confirm?token=${token}`;

    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Welcome to Nice App! Confirm your Email',
      template: './welcome', // templates/welcome.ejs
      context: {
        name: user.email, // passed into template
        confirmationUrl,
      },
    });
  }

  /**
   * Send a password reset email
   */
  async sendResetPassword(user: User, resetToken: string): Promise<void> {
    const resetUrl = `https://example.com/auth/reset-password?token=${resetToken}`;

    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Reset Your Password - Nice App',
      template: './reset-password', // templates/reset-password.ejs
      context: {
        name: user.email,
        resetUrl,
      },
    });
  }
}
