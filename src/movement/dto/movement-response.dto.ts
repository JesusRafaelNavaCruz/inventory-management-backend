import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class MovementResponseDto {
  @ApiProperty({
    example: '64f6c2f9a5b6c8e1c4a5d1b4',
    description: 'ID único del movimiento',
  })
  @Expose()
  id: string;

  @ApiProperty({
    example: 'Entrada',
    description: 'Tipo de movimiento',
    enum: ['Entrada', 'Salida', 'Asignación', 'Devolución'],
  })
  @Expose()
  type: string;

  @ApiProperty({
    example: 5,
    description: 'Cantidad de activos o consumibles movidos',
  })
  @Expose()
  quantity: number;

  @ApiProperty({
    example: '64f6c2f9a5b6c8e1c4a5d1b2',
    description: 'ID del item relacionado',
  })
  @Expose()
  itemId: string;

  @ApiProperty({
    example: '64f6c2f9a5b6c8e1c4a5d1b3',
    description: 'ID del usuario responsable',
  })
  @Expose()
  userId: string;

  @ApiProperty({
    example: 'Ingreso de stock inicial',
    description: 'Notas del movimiento',
  })
  @Expose()
  notes?: string;

  @ApiProperty({
    example: '2025-08-27T10:15:30.000Z',
    description: 'Fecha de creación del registro',
  })
  @Expose()
  createdAt: Date;

  @ApiProperty({
    example: '2025-08-27T10:15:30.000Z',
    description: 'Última actualización del registro',
  })
  @Expose()
  updatedAt: Date;
}
