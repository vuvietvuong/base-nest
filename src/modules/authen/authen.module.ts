import { Module } from '@nestjs/common';
import { AuthController } from '@/modules/authen/authen.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '@/models/entities/user.entity';
import { AuthService } from '@/modules/authen/authen.service';
import { JwtModule } from '@nestjs/jwt';
import { UtilsModule } from '@/modules/utils/utils.module';
import { AdminEntity } from '@/models/entities/admin.entity';
import { Configuration } from '@/config';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, AdminEntity]),
    JwtModule.register({
      global: true,
      secret: Configuration.JWT_SECRET,
      signOptions: { expiresIn: '300s' },
    }),
    UtilsModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
