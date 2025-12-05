import { Module } from '@nestjs/common';
import { AdminController } from '@/modules/user/admin.controller';
import { UserController } from '@/modules/user/user.controller';
import { AdminService } from '@/modules/user/admin.service';
import { UserService } from '@/modules/user/user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '@/models/entities/user.entity';
import { AdminEntity } from '@/models/entities/admin.entity';
import { UtilsModule } from '@/modules/utils/utils.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, AdminEntity]), UtilsModule],
  providers: [AdminService, UserService],
  controllers: [AdminController, UserController],
})
export class UserModule {}
