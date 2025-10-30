import { Injectable } from '@nestjs/common';
import { EncryptReqDto } from './dto/encrypt-req.dto';
import { EncryptResDto } from './dto/encrypt-res.dto';
import { DecryptReqDto } from './dto/decrypt-req.dto';
import { DecryptResDto } from './dto/decrypt-res.dto';
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import e from 'express';

@Injectable()
export class AppService {
  private publicKey: string;
  private privateKey: string;


  constructor() {
    const keyPath = path.join(__dirname, '../keys');
    this.privateKey = fs.readFileSync(
      path.join(keyPath, 'private.pem'),
      'utf8',
    );

    this.publicKey = fs.readFileSync(
      path.join(keyPath, 'public.pem'),
      'utf8',
    );
  }
  getHello(): string {
    return 'Hello World!';
  }

  getEncryptData(encryptReqDto: EncryptReqDto): EncryptResDto {
    const { payload } = encryptReqDto;
    const aesKey = crypto.randomBytes(32);
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv('aes-256-cbc', aesKey, iv);
    let encrypted = cipher.update(payload, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    const data2 = encrypted;

    const keyIvBuffer = Buffer.concat([aesKey, iv]);
    const data1 = crypto
      .publicEncrypt(this.publicKey, keyIvBuffer)
      .toString('base64');

    return {
      successful: true,
      error_code: '',
      data: { data1: data1, data2: data2 },
    };
  }

  getDecryptData(decryptReqDto: DecryptReqDto): DecryptResDto {
    const { data1, data2 } = decryptReqDto;
   
    if (!data1 || !data2) {
      return {
        successful: false,
        error_code: '400',
        data: null,
      };
    }


    const keyIvBuffer = crypto.privateDecrypt(
      this.privateKey,
      Buffer.from(data1, 'base64'),
    );

    const aesKey = keyIvBuffer.slice(0, 32);
    const iv = keyIvBuffer.slice(32, 48);

    const decipher = crypto.createDecipheriv('aes-256-cbc', aesKey, iv);
    let decrypted = decipher.update(data2, 'base64', 'utf8');
    decrypted += decipher.final('utf8');

    return {
      successful: true,
      error_code: '',
      data: { payload: decrypted },
    };
  }
}
