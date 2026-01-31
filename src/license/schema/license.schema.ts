import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

@Schema({ timestamps: true })
export class License {
  @ApiProperty({ example: 'Office 365', description: 'Nombre de la licencia' })
  @Prop({ required: true })
  name: string;

  @ApiProperty({
    example: 'Software de ofimática',
    description: 'Descripción de la licencia',
  })
  @Prop()
  description?: string;

  @ApiProperty({
    example: '2025-12-31',
    description: 'Fecha de expiración de la licencia',
  })
  @Prop({ required: true })
  expirationDate: Date;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Activo o equipo al que está vinculada la licencia',
  })
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Item' })
  linkedItemId: string;
}

export const LicenseSchema = SchemaFactory.createForClass(License);
