import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { UserService } from '@/modules/user/user.service';
import { ListUserDtoRequest } from '@/modules/user/dto/list-user.dto';
import { UserAuthGuard } from '@/modules/authen/userAuth.guard';
import { AuthUser, Roles } from '@/modules/authen/roles.decorator';
import { ROLE } from '@/config';
import { VerifyTokenDtoRequet } from '@/modules/user/dto/verify-token.dto';
import { UpdateEmailDtoRequest } from '@/modules/user/dto/update-email.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UserDetailDtoRequest } from '@/modules/user/dto/user-detail.dto';
import { Response } from 'express';

@Controller('user')
@ApiTags('User Controller')
@ApiBearerAuth()
export class UserController {
  constructor(private userService: UserService) {}
  @UseGuards(UserAuthGuard)
  // @Roles(ROLE.admin)
  @Get('list')
  async handleListUser(@Query() query: ListUserDtoRequest) {
    return this.userService.handleListUser(query);
  }

  @UseGuards(UserAuthGuard)
  @Roles(ROLE.user)
  @Post('verify/send-email')
  async handleSendEmail(@Body() body: UpdateEmailDtoRequest) {
    return this.userService.sendEmail(body.email);
  }

  @Get('verify/token/:token')
  async handleVerifyEmail(@Param() param: VerifyTokenDtoRequet, @Res() res: Response) {
    return this.userService.verifyUser(param.token, res);
  }

  @UseGuards(UserAuthGuard)
  @Get('profile')
  @Roles(ROLE.user)
  async getUserProfile(@AuthUser() userId: number) {
    return this.userService.getUserProfile(userId);
  }

  @UseGuards(UserAuthGuard)
  @Roles(ROLE.admin)
  @Get('detail/:id')
  async getUserDetails(@Param() params: UserDetailDtoRequest) {
    return this.userService.getUserProfile(params.id);
  }

  @UseGuards(UserAuthGuard)
  @Post('email/update')
  @Roles(ROLE.user)
  @HttpCode(200)
  async updateUserEmail(
    @AuthUser() userId: number,
    @Body() body: UpdateEmailDtoRequest,
  ) {
    return this.userService.updateUserEmail(userId, body.email);
  }
}
