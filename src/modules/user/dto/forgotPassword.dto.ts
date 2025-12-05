import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class ForgotPasswordDtoRequets {
  @ApiProperty({
    required: true,
    type: 'string',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;
}
