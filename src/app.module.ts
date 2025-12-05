import { Module } from '@nestjs/common';
import { AuthModule } from './modules/authen/authen.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './modules/user/user.module';
import { Configuration } from '@/config';
import { AdminSeeder } from "@/seeders/admin.seeder";
import { AdminEntity } from "@/models/entities/admin.entity";

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forRoot({
      type: Configuration.DATABASE_TYPE as any,
      host: Configuration.DATABASE_HOST,
      port: Configuration.DATABASE_PORT,
      username: Configuration.DATABASE_USERNAME,
      password: Configuration.DATABASE_PASSWORD,
      database: Configuration.DATABASE_NAME,
      entities: [__dirname + '/models/entities/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    UserModule,
    TypeOrmModule.forFeature([AdminEntity])
  ],
  controllers: [],
  providers: [
    AdminSeeder,
  ],
})
export class AppModule {}
