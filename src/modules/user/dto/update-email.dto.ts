import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateEmailDtoRequest {
  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  email: string;
}
