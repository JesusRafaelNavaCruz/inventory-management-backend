import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Movement extends Document {
  @ApiProperty({ example: 'Entrada', description: 'Tipo de movimiento' })
  @Prop({
    required: true,
    enum: ['Entrada', 'Salida', 'Asignación', 'Devolución'],
  })
  type: string;

  @ApiProperty({ example: 5, description: 'Cantidad de activos movidos' })
  @Prop({ required: true })
  quantity: number;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Activo o consumible relacionado',
  })
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Item' })
  itemId: string;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Usuario responsable del movimiento',
  })
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  userId: string;

  @ApiProperty({
    example: 'Ingreso nuevo stock',
    description: 'Observaciones del movimiento',
  })
  @Prop()
  notes: string;
}

export const MovementSchema = SchemaFactory.createForClass(Movement);
