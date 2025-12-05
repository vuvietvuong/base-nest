import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AdminEntity } from '@/models/entities/admin.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Configuration } from '@/config';
import crypto from 'crypto';
import { EmailService } from '@/modules/utils/email.service';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(AdminEntity)
    private adminRepository: Repository<AdminEntity>,
    private emailService: EmailService,
  ) {}

  async handleCreateAdmin(email: string, password: string) {
    try {
      const hashedPassword = await bcrypt.hash(password, Configuration.SALT);
      const admin = new AdminEntity();
      admin.email = email;
      admin.password = hashedPassword;
      await this.adminRepository.save(admin);
      return true;
    } catch (e) {
      throw new HttpException(e.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async handleForgotPassword(email: string) {
    try {
      const user = await this.adminRepository.findOne({
        where: {
          email: email,
        },
      });
      if (!user) {
        throw new NotFoundException('Email not found');
      }
      const newPassword = crypto.randomBytes(8).toString('hex');
      const hashedPassword = await bcrypt.hash(newPassword, Configuration.SALT);
      // update
      await this.adminRepository.update(
        {
          id: user.id,
        },
        {
          password: hashedPassword,
        },
      );
      // send email:
      await this.sendEmailResetPassword(newPassword, user.email);
      return {
        message: 'Change password successfully',
      };
    } catch (e) {
      throw new HttpException(e, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async handleChangePassword(
    newPassword: string,
    userId: number,
  ): Promise<{ message: string }> {
    try {
      const user = await this.adminRepository.findOne({
        where: {
          id: userId,
        },
      });
      if (!user) {
        throw new NotFoundException('User not exist');
      }
      const hashedPassword = await bcrypt.hash(newPassword, Configuration.SALT);
      await this.adminRepository.update(
        { id: userId },
        { password: hashedPassword },
      );
      return {
        message: 'Password updated',
      };
    } catch (e) {
      throw e;
    }
  }

  async sendEmailResetPassword(newPassword: string, email: string) {
    try {
      const htmlContent = `
      <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Email Verification</title>
          </head>
          <body>
          <p>Dear User,</p>
          <p>Your new password: </p>
          <a 
            style="display: inline-block; 
            padding: 10px 20px; 
            background-color: #007bff; 
            color: #fff; 
            text-decoration: none;"
          >
          newPassword
          </a>
         
          <p>Thank you!</p>
          </body>
          </html>
      `;
      const content = htmlContent.replaceAll('newPassword', `${newPassword}`);
      return await this.emailService.sendEmail(
        email,
        'New Password',
        'New Password',
        content,
      );
    } catch (e) {
      throw e;
    }
  }
}
