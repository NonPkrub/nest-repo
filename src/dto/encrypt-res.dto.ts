import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EncryptDataDto {
    @ApiProperty()
    readonly data1: string;
    @ApiProperty()
    readonly data2: string;
}

export class EncryptResDto {
  @ApiProperty()
  readonly successful: boolean;

  @ApiProperty()
  readonly error_code: string;

  @ApiPropertyOptional()
  readonly data: EncryptDataDto | null;
}
