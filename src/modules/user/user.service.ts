import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserEntity } from '@/models/entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ListUserDtoRequest } from '@/modules/user/dto/list-user.dto';
import { EmailService } from '@/modules/utils/email.service';
import * as crypto from 'crypto';
import { Configuration } from '@/config';
import { Response } from 'express';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    private emailService: EmailService,
  ) {}

  async getUserProfile(id: number) {
    try {
      const user = this.userRepository.findOne({
        where: {
          id: id,
        },
      });
      if (!user) {
        throw new NotFoundException('User not found');
      }
      return user;
    } catch (e) {
      throw e;
    }
  }
  async handleListUser(data: ListUserDtoRequest) {
    const { page, size, sort } = data;
    const skip = (page - 1) * size;
    const [users, total] = await this.userRepository.findAndCount({
      skip,
      take: size,
      order: {
        createdAt: sort as any,
      },
    });
    return { data: users, total, page, size };
  }

  async sendEmail(email: string) {
    try {
      // const payload = this.jwtService.verify(token);
      const user = await this.userRepository.findOne({
        where: {
          email: email,
        },
      });
      if (!user) {
        throw new NotFoundException('Email is not register!');
      }
      let token;
      token = user.verificationToken;
      if (!user.isVerify && user.verificationToken == null) {
        token = await this.generateVerificationToken(user.id);
      }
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
          <p>Please click the button below to verify your email address:</p>
          <a href="verificationLink" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: #fff; text-decoration: none;">Verify Email</a>
          <p>If the button above does not work, you can also verify your email by copying and pasting the following link into your browser:</p>
          <p> verificationLink </p>
          <p>Thank you!</p>
          </body>
          </html>
      `;
      const content = htmlContent.replaceAll(
        'verificationLink',
        `${Configuration.BASE_URL}/user/verify/token/${token}`,
      );
      return await this.emailService.sendEmail(
        email,
        'Stake vault email verify',
        'Stake vault email verify',
        content,
      );
    } catch (error) {
      throw error;
    }
  }

  async generateVerificationToken(userId: number): Promise<string> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const token = crypto.randomBytes(20).toString('hex');
    user.verificationToken = token;
    await this.userRepository.save(user);
    return token;
  }

  async verifyUser(token: string, res: Response): Promise<void> {
    const user = await this.userRepository.findOne({
      where: {
        verificationToken: token,
      },
    });
    if (!user) {
      throw new BadRequestException('Invalid verification token');
    }
    user.isVerify = true;
    user.verificationToken = null;
    await this.userRepository.save(user);
    return res.redirect(`http://localhost:3000/user/verify/success`)
  }

  async updateUserEmail(
    userId: number,
    email: string,
  ): Promise<{ message: string }> {
    const user = await this.userRepository.findOne({
      where: {
        id: userId,
      },
    });
    if (user.isVerify == true) {
      throw new BadRequestException('User already verify email');
    }
    user.email = email;
    const updated = await this.userRepository.update(userId, { email: email });
    if (updated.affected) {
      await this.sendEmail(email);
    }
    return {
      message: 'Update email successfully',
    };
  }
}
