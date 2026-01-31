import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateLocationDto {
  @ApiProperty({ example: 'Matriz', description: 'Oficina Central' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ enum: ['Almacén', 'Oficina', 'Estante', 'Móvil'] })
  @IsString()
  @IsNotEmpty()
  @IsEnum(['Almacén', 'Oficina', 'Estante', 'Móvil'])
  type: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
