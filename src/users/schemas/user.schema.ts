import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @ApiProperty({
    example: 'juan@example.com',
    description: 'Correo electrónico único del usuario',
  })
  @Prop({ required: true, unique: true })
  email: string;

  @ApiProperty({
    example: 'hashedPassword123',
    description: 'Contraseña hasheada del usuario',
  })
  @Prop({ required: true })
  password: string;

  @ApiProperty({
    example: 'Juan Pérez',
    description: 'Nombre completo del usuario',
  })
  @Prop({ required: true })
  name: string;

  @ApiProperty({
    example: 'admin',
    description: 'Rol del usuario (admin, empleado, auditor, etc.)',
  })
  @Prop({ default: 'user' })
  role: string; // 'user', 'admin'

  @ApiProperty({
    example: 'active',
    description: 'Estado de la cuenta del usuario',
  })
  @Prop({ default: 'Activo', enum: ['Activo', 'Inactivo', 'Bloqueado'] })
  status: string;

  @Prop()
  refreshToken?: string;
}

export type UserDocument = User & Document<Types.ObjectId>;
export const UserSchema = SchemaFactory.createForClass(User);
