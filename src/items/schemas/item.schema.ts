import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Item extends Document {
  @ApiProperty({
    example: 'Laptop Dell XPS 13',
    description: 'Nombre del activo o consumible',
  })
  @Prop({ required: true })
  name: string;

  @ApiProperty({
    example: 'Activo',
    description: 'Tipo (Activo, Herramienta, Consumible, Licencia)',
  })
  @Prop({
    enum: ['Herramienta', 'Activo', 'Insumo', 'Consumible', 'Licencia'],
    required: true,
  })
  type: string;

  @ApiProperty({
    example: 'Equipo de cómputo',
    description: 'Categoría del activo',
  })
  @Prop({ required: true })
  category: string;

  @Prop()
  serialNumber: string;

  @Prop()
  barcode: string;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Usuario asignado si aplica',
  })
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  assignedTo?: string;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Ubicación actual del activo',
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true,
  })
  locationId: string;

  @Prop({
    enum: ['Operativo', 'Prestado', 'Dañado', 'Baja'],
    default: 'Operativo',
    required: true,
  })
  status: string;

  @ApiProperty({ example: 10, description: 'Cantidad disponible en stock' })
  @Prop({ default: 0 })
  stock: number;

  @Prop({ default: 0 })
  minimunStock: number;

  @Prop({ default: 'pieza' })
  unit: string;

  @Prop({ default: Date.now() })
  createdAt: Date;
}

export const ItemSchema = SchemaFactory.createForClass(Item);
