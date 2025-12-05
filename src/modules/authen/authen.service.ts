import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ethers } from 'ethers';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@/models/entities/user.entity';
import { Repository } from 'typeorm';
import { ROLE } from '@/config';
import { AdminEntity } from '@/models/entities/admin.entity';
import * as bcrypt from 'bcrypt';
import { UserLoginResponse } from './dto/response/user-response';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(AdminEntity)
    private adminRepository: Repository<AdminEntity>,
  ) {}

  async handleVerify(
    message: string,
    signature: string,
  ): Promise<UserLoginResponse> {
    let user: UserEntity;
    let payload = {};
    const userAddress = await this.verifySignature(message, signature);
    if (!userAddress) {
      throw new NotFoundException('Not valid');
    }
    user = await this.userRepository.findOne({
      where: {
        address: userAddress,
      },
    });
    if (user) {
      payload = {
        sub: user.id,
        role: ROLE.user,
      };
    } else {
      user = new UserEntity();
      user.address = userAddress.toLowerCase();
      const insertUser = await this.userRepository.save(user);
      payload = {
        sub: insertUser.id,
        role: ROLE.user,
      };
      user = insertUser;
    }
    delete user.createdAt;
    delete user.updatedAt;
    return {
      user: user,
      accessToken: this.handleGenerateAccessToken(payload),
      refreshToken: await this.handleGenerateRefreshToken(payload),
    };
  }

  async verifySignature(message: string, signature: string): Promise<string> {
    try {
      const signerAddress = ethers.verifyMessage(message, signature);
      return signerAddress.toLowerCase();
    } catch (e) {
      throw e;
    }
  }

  async handleLoginAdmin(email: string, password: string) {
    try {
      const admin = await this.adminRepository.findOne({
        where: {
          email: email,
        },
      });
      if (!admin) {
        throw new NotFoundException('Email or password mismatch');
      }
      const passwordMatch = await bcrypt.compare(password, admin.password);
      if (!passwordMatch) {
        throw new NotFoundException('Email or password mismatch');
      }
      const payload = {
        sub: admin.id,
        role: ROLE.admin,
      };
      delete admin.createdAt;
      delete admin.updatedAt;
      delete admin.password;
      return {
        user: admin,
        accessToken: this.handleGenerateAccessToken(payload),
        refreshToken: await this.handleGenerateRefreshToken(payload),
      };
    } catch (e) {
      throw e;
    }
  }
  handleGenerateAccessToken(payload: any): string {
    const accessPayload = { ...payload, key: 'Access token' };
    return this.jwtService.sign(accessPayload);
  }

  async handleGenerateRefreshToken(payload: any): Promise<string> {
    const refreshPayload = { ...payload, key: 'Refresh token' };
    return await this.jwtService.signAsync(refreshPayload, { expiresIn: '7d' });
  }

  async refreshTokenUser(
    refreshToken: string,
  ): Promise<{ accessToken: string }> {
    const decodeToken = this.jwtService.decode(refreshToken) as { sub: number };
    if (!decodeToken || !decodeToken.sub) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    const user = await this.userRepository.findOne({
      where: {
        id: decodeToken.sub,
      },
    });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const payload = {
      sub: user.id,
      role: ROLE.user,
    };
    const accessToken = this.handleGenerateAccessToken(payload);
    return { accessToken };
  }

  async refreshTokenAdmin(
    refreshToken: string,
  ): Promise<{ accessToken: string }> {
    const decodeToken = this.jwtService.decode(refreshToken) as { sub: number };
    if (!decodeToken || !decodeToken.sub) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    const user = await this.adminRepository.findOne({
      where: {
        id: decodeToken.sub,
      },
    });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const payload = {
      sub: user.id,
      role: ROLE.admin,
    };
    const accessToken = this.handleGenerateAccessToken(payload);
    return { accessToken };
  }
}
