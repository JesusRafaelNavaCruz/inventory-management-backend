import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T> {
  @ApiProperty({ example: true })
  statusCode: number;

  @ApiProperty({ example: 'Operación realizada con éxito' })
  message: string;

  @ApiProperty({ description: 'Datos de la respuesta' })
  data: T;

  constructor(success: number, message: string, data: T) {
    this.statusCode = success;
    this.message = message;
    this.data = data;
  }
}
