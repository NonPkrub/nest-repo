import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength, IsNotEmpty } from 'class-validator';

export class EncryptReqDto {
  @ApiProperty()
  @IsString()
  @MinLength(0)
  @MaxLength(2000)
  @IsNotEmpty()
  readonly payload: string;
}
