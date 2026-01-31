import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Location extends Document {
  @ApiProperty({
    example: 'Almacén Central',
    description: 'Nombre de la ubicación',
  })
  @Prop({ required: true })
  name: string;

  @ApiProperty({ example: 'Almacén', description: 'Tipo de ubicación' })
  @Prop({
    enum: ['Almacén', 'Oficina', 'Estante', 'Móvil'],
    required: true,
  })
  type: string;

  @ApiProperty({
    example: 'Ubicación dentro del almacén principal',
    description: 'Descripción de la ubicación',
  })
  @Prop()
  description: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const LocationSchema = SchemaFactory.createForClass(Location);
