import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateMovementDto {
  @ApiProperty({
    example: 'Entrada',
    description: 'Tipo de movimiento',
    enum: ['Entrada', 'Salida', 'Asignación', 'Devolución'],
  })
  @IsEnum(['Entrada', 'Salida', 'Asignación', 'Devolución'])
  @IsNotEmpty()
  type: string;

  @ApiProperty({ example: 5, description: 'Cantidad de activos movidos' })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Activo o consumible relacionado',
  })
  @IsMongoId()
  itemId: string;

  @ApiProperty({
    example: '60f6c2f9a5b6c8e1c4a5d1b2',
    description: 'Usuario responsable del movimiento',
  })
  @IsMongoId()
  userId: string;

  @ApiProperty({
    example: 'Ingreso nuevo stock',
    description: 'Observaciones del movimiento',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
