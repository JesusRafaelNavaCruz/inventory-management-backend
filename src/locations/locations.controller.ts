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
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LocationsService } from './locations.service';
import {
  CreateLocationDto,
  LocationResponseDto,
  UpdateLocationDto,
} from './dto';
import { ApiResponseDto } from 'src/common/api-response.dto';
import { PaginatedResponseDto } from 'src/common/paginated-response.dto';

@ApiTags('Locations')
@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create new Location' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'New Location created',
    type: LocationResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid data',
  })
  async create(
    @Body() createLocationDto: CreateLocationDto,
  ): Promise<ApiResponseDto<LocationResponseDto>> {
    const location = await this.locationsService.create(createLocationDto);
    return new ApiResponseDto(
      HttpStatus.OK,
      'Location create successfully',
      location,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get All Locations' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Locations List',
    type: [LocationResponseDto],
  })
  async findAll(
    @Query('limit') limit = 10,
    @Query('offset') offset = 0,
  ): Promise<PaginatedResponseDto<LocationResponseDto>> {
    const { data, total } = await this.locationsService.findAll(limit, offset);
    return {
      statusCode: HttpStatus.OK,
      message: 'Item retrieved successfully',
      data,
      total,
      limit,
      offset,
      nextPage: offset + limit < total ? offset + limit : null,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get Location by Id' })
  @ApiParam({
    name: 'id',
    description: 'Location Id',
    example: '1234',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Item not found',
    type: LocationResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Invalid data',
  })
  async findOne(
    @Param('id') id: string,
  ): Promise<ApiResponseDto<LocationResponseDto>> {
    const location = await this.locationsService.findOne(id);
    return new ApiResponseDto(
      HttpStatus.OK,
      'Location retrieved successfully',
      location,
    );
  }

  @Put(':id')
  @ApiOperation({ summary: 'Modify an exist Location' })
  @ApiParam({
    name: 'id',
    description: 'Item id',
    example: '507f1f77bcf86cd799439011',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Updated Item',
    type: LocationResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Invalid data',
  })
  async update(
    @Param('id') id: string,
    @Body() updateLocationDto: UpdateLocationDto,
  ): Promise<ApiResponseDto<LocationResponseDto>> {
    const item = await this.locationsService.update(id, updateLocationDto);
    return new ApiResponseDto(HttpStatus.OK, 'Item updated successfully', item);
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    description: 'Item id',
    example: '507f1f77bcf86cd799439011',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Deleted Item',
    type: LocationResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Invalid data',
  })
  async delete(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    await this.locationsService.remove(id);
    return new ApiResponseDto(
      HttpStatus.OK,
      'Location deleted successfully',
      null,
    );
  }
}
