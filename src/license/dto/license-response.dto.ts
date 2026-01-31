import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class LicenseResponseDto {
  @ApiProperty()
  @Expose()
  _id: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty()
  @Expose()
  expirationDate: Date;

  @ApiProperty()
  @Expose()
  linkedItemId: string;
}
