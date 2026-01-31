import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { MovementService } from './movement.service';
import {
  CreateMovementDto,
  MovementResponseDto,
  UpdateMovementDto,
} from './dto';

@ApiTags('Movements')
@Controller('movement')
export class MovementController {
  constructor(private readonly movementService: MovementService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo movimiento' })
  @ApiResponse({
    status: 201,
    description: 'Movimiento creado exitosamente',
    type: MovementResponseDto,
  })
  async create(
    @Body() createMovementDto: CreateMovementDto,
  ): Promise<MovementResponseDto> {
    return await this.movementService.create(createMovementDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los movimientos' })
  @ApiResponse({
    status: 200,
    description: 'Lista de movimientos',
    type: [MovementResponseDto],
  })
  async findAll(): Promise<MovementResponseDto[]> {
    return await this.movementService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un movimiento por ID' })
  @ApiResponse({
    status: 200,
    description: 'Movimiento encontrado',
    type: MovementResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Movimiento no encontrado' })
  async findOne(@Param('id') id: string): Promise<MovementResponseDto> {
    return this.movementService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un movimiento por ID' })
  @ApiResponse({
    status: 200,
    description: 'Movimiento actualizado',
    type: MovementResponseDto,
  })
  async update(
    @Param('id') id: string,
    @Body() updateMovementDto: UpdateMovementDto,
  ): Promise<MovementResponseDto> {
    return await this.movementService.update(id, updateMovementDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un movimiento por ID' })
  @ApiResponse({ status: 200, description: 'Movimiento eliminado' })
  @ApiResponse({ status: 404, description: 'Movimiento no encontrado' })
  async delete(@Param('id') id: string): Promise<MovementResponseDto> {
    return await this.movementService.delete(id);
  }
}
