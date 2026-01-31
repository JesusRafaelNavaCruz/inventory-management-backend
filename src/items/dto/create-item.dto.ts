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

export class CreateItemDto {
  @ApiProperty({ example: 'Monitor HP' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    enum: ['Herramienta', 'Activo', 'Insumo', 'Consumible', 'Licencia'],
  })
  @IsString()
  @IsNotEmpty()
  @IsEnum(['Herramienta', 'Activo', 'Insumo', 'Consumible', 'Licencia'])
  type: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  serialNumber: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  barcode: string;

  @ApiProperty({ required: false, description: 'Usuario asignado si aplica' })
  @IsOptional()
  assignedTo?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsMongoId()
  locationId: string;

  @ApiProperty({
    enum: ['Operativo', 'Prestado', 'Dañado', 'Baja'],
    default: 'Operativo',
  })
  @IsEnum(['Operativo', 'Prestado', 'Dañado', 'Baja'])
  status: string;

  @ApiProperty({ required: false, default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  stock?: number;

  @ApiProperty({ required: false, default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minimunStock?: number;

  @ApiProperty({ required: false, default: 'pieza' })
  @IsOptional()
  @IsString()
  unit?: string;
}
