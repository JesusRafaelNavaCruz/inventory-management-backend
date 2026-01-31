import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class LocationResponseDto {
  @ApiProperty()
  @Expose()
  _id: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty({ enum: ['Almacén', 'Oficina', 'Estante', 'Móvil'] })
  @Expose()
  type: string;

  @ApiProperty({ required: false })
  @Expose()
  description?: string;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
