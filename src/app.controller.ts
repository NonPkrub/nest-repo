import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AppService } from './app.service';
import { EncryptReqDto } from './dto/encrypt-req.dto';
import { DecryptReqDto } from './dto/decrypt-req.dto';
import { EncryptResDto } from './dto/encrypt-res.dto';
import { DecryptResDto } from './dto/decrypt-res.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('get-encrypt-data')
  @ApiOperation({ summary: 'Encrypt payload' })
  getEncryptData(@Body() encryptReqDto: EncryptReqDto): EncryptResDto {
    try {
      return this.appService.getEncryptData(encryptReqDto);
    } catch {
      return {
        successful: false,
        error_code: '500',
        data: null,
      };
    }
  }

  @Post('get-decrypt-data')
  @ApiOperation({ summary: 'Decrypt data' })
  getDecryptData(@Body() decryptReqDto: DecryptReqDto): DecryptResDto {
    try {
      return this.appService.getDecryptData(decryptReqDto);
    } catch {
      return {
        successful: false,
        error_code: '500',
        data: null,
      };
    }
  }
}
