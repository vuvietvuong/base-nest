import { IsIn, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ListUserDtoRequest {
  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  page: number;

  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  size: number;

  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  @IsIn(['asc', 'desc'], { message: 'Sort must be "asc" or "desc"' })
  sort?: string;

  constructor(data: Partial<ListUserDtoRequest>) {
    Object.assign(this, data);
    this.page = this.page || 1;
    this.size = this.size || 10;
  }
}
