import { Schema } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsMongoId, IsNotEmpty, IsString } from 'class-validator';

@Schema({ timestamps: true })
export class CreateLicenseDto {
  @ApiProperty({ example: 'Office 365', description: 'Nombre de la licencia' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Software de ofimatica',
    description: 'Descripción de licencia',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: '2025-12-31',
    description: 'Fecha de expiración de la licencia',
  })
  @IsNotEmpty()
  @IsDate()
  expirationDate: Date;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Activo o equipo al que está vinculada la licencia',
  })
  @IsMongoId()
  @IsString()
  @IsNotEmpty()
  linkedItemId: string;
}
