import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LicenseService } from './license.service';
import { CreateLicenseDto, LicenseResponseDto, UpdateLicenseDto } from './dto';
import { ApiResponseDto } from 'src/common/api-response.dto';

@ApiTags('Licenses')
@Controller('license')
export class LicenseController {
  constructor(private readonly licenseService: LicenseService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva licencia' })
  @ApiResponse({
    status: 201,
    description: 'Licencia creada',
    type: LicenseResponseDto,
  })
  async create(
    @Body() createLicenseDto: CreateLicenseDto,
  ): Promise<ApiResponseDto<LicenseResponseDto>> {
    const license = await this.licenseService.create(createLicenseDto);

    return new ApiResponseDto(
      HttpStatus.OK,
      'License created successfully',
      license,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las licencias' })
  @ApiResponse({
    status: 200,
    description: 'Lista de licencias',
    type: [LicenseResponseDto],
  })
  async findAll(
    @Query('limit') limit = 10,
    @Query('offset') offset = 0,
  ): Promise<{
    statusCode: number;
    message: string;
    data: LicenseResponseDto[];
    total: number;
    limit: number;
    offset: number;
    nextPage: number | null;
  }> {
    const { data, total } = await this.licenseService.findAll(limit, offset);

    return {
      statusCode: HttpStatus.OK,
      message: 'License retrieved successfully',
      data,
      total,
      limit,
      offset,
      nextPage: offset + limit < total ? offset + limit : null,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una licencia por ID' })
  @ApiResponse({
    status: 200,
    description: 'Licencia encontrada',
    type: LicenseResponseDto,
  })
  async findOne(
    @Param('id') id: string,
  ): Promise<ApiResponseDto<LicenseResponseDto>> {
    const license = await this.licenseService.findOne(id);
    return new ApiResponseDto(
      HttpStatus.OK,
      'License retrieved successfully',
      license,
    );
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una licencia por ID' })
  @ApiResponse({
    status: 200,
    description: 'Licencia actualizada',
    type: LicenseResponseDto,
  })
  async update(
    @Param('id') id: string,
    @Body() updateLicenseDto: UpdateLicenseDto,
  ): Promise<ApiResponseDto<LicenseResponseDto>> {
    const license = await this.licenseService.updated(id, updateLicenseDto);
    return new ApiResponseDto(
      HttpStatus.OK,
      'License updated successfully',
      license,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una licencia por ID' })
  @ApiResponse({ status: 200, description: 'Licencia eliminada' })
  async delete(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    await this.licenseService.remove(id);
    return new ApiResponseDto(
      HttpStatus.OK,
      'License deleted successfully',
      null,
    );
  }
}
