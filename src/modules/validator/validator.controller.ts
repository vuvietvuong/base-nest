import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserAuthGuard } from '@/modules/authen/userAuth.guard';
import { Roles } from '@/modules/authen/roles.decorator';
import { ROLE } from '@/config';

@Controller('auth')
export class ValidatorController {
  @UseGuards(UserAuthGuard)
  @Get('')
  @Roles(ROLE.user)
  async getListValidator() {
    return ['Okie'];
  }
}
