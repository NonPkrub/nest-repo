import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class DecryptDataDto {
  @ApiProperty()
  readonly payload: string;
}

export class DecryptResDto {
  @ApiProperty()
  readonly successful: boolean;

  @ApiProperty()
  readonly error_code: string;

  @ApiPropertyOptional()
  readonly data: DecryptDataDto | null;
}
