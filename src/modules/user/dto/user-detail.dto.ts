import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UserDetailDtoRequest {
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    type: 'number',
  })
  id: number;
}
