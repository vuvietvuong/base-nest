import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { CreateAdminDtoRequest } from '@/modules/user/dto/create-admin.dto';
import { AdminService } from '@/modules/user/admin.service';
import { UserAuthGuard } from '@/modules/authen/userAuth.guard';
import { AuthUser, Roles } from '@/modules/authen/roles.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ROLE } from '@/config';
import { ForgotPasswordDtoRequets } from '@/modules/user/dto/forgotPassword.dto';
import { AdminChangePasswordDtoRequest } from '@/modules/user/dto/adminChangePassword.dto';

@Controller('admin')
@ApiTags('Admin Controller')
@ApiBearerAuth()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @UseGuards(UserAuthGuard)
  @Roles(ROLE.admin)
  @Put('create')
  async createAdmin(@Body() data: CreateAdminDtoRequest) {
    return this.adminService.handleCreateAdmin(data.email, data.password);
  }
  @Post('password/forgot')
  async forgotPassword(@Body() body: ForgotPasswordDtoRequets) {
    return this.adminService.handleForgotPassword(body.email);
  }
  @UseGuards(UserAuthGuard)
  @Roles(ROLE.admin)
  @Post('password/change')
  async changePassword(@Body() body: AdminChangePasswordDtoRequest) {
    return this.adminService.handleChangePassword(body.password, body.userId);
  }
}
