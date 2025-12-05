import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from '@/modules/authen/authen.service';
import { AdminLoginDtoRequest } from '@/modules/authen/dto/request/admin-login.dto';
import { UserLoginDtoRequest } from '@/modules/authen/dto/request/user-login.dto';
import { ApiTags } from '@nestjs/swagger';

@Controller('auth')
@ApiTags('Auth Controller')
export class AuthController {
  constructor(private authService: AuthService) {}
  @Post('verify')
  @HttpCode(200)
  async getVerifyRequest(@Body() data: UserLoginDtoRequest) {
    return await this.authService.handleVerify(data.message, data.signature);
  }
  @Post('/admin/login')
  @HttpCode(200)
  async getLoginAdmin(@Body() data: AdminLoginDtoRequest) {
    return this.authService.handleLoginAdmin(data.email, data.password);
  }
  @Post('user/refresh-token')
  async userRefreshToken(@Body() refreshToken: string) {
    return this.authService.refreshTokenUser(refreshToken);
  }
  @Post('admin/refresh-token')
  async adminRefreshToken(@Body() refreshToken: string) {
    return this.authService.refreshTokenAdmin(refreshToken);
  }
}
