import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VerifyTokenDtoRequet {
  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  token: string;
}
