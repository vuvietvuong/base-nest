import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UserLoginDtoRequest {
  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  message: string;
  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  signature: string;
}
