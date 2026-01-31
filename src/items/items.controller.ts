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
import { CreateItemDto, ItemResponseDto, UpdateDto } from './dto';
import { ItemsService } from './items.service';
import { ApiResponseDto } from 'src/common/api-response.dto';

@ApiTags('Items')
@Controller('items')
export class ItemsController {
  constructor(private readonly itemService: ItemsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new Item' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'New item created',
    type: ItemResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid data',
  })
  async create(
    @Body() createDto: CreateItemDto,
  ): Promise<ApiResponseDto<ItemResponseDto>> {
    const item = await this.itemService.create(createDto);
    return new ApiResponseDto(HttpStatus.OK, 'Item create successfully', item);
  }

  @Get()
  @ApiOperation({ summary: 'Get all items registered' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Items list',
    type: [ItemResponseDto],
  })
  async findAll(
    @Query('limit') limit = 10,
    @Query('offset') offset = 0,
  ): Promise<{
    statusCode: number;
    message: string;
    data: ItemResponseDto[];
    total: number;
    limit: number;
    offset: number;
    nextPage: number | null;
  }> {
    const { data, total } = await this.itemService.findAll(limit, offset);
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
  @ApiOperation({ summary: 'Get item by Id' })
  @ApiParam({
    name: 'id',
    description: 'ID del producto',
    example: '123',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Item not found',
    type: ItemResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Invalid data',
  })
  async findOne(
    @Param('id') id: string,
  ): Promise<ApiResponseDto<ItemResponseDto>> {
    const item = await this.itemService.findOne(id);
    return new ApiResponseDto(
      HttpStatus.OK,
      'Item retrieved successfully',
      item,
    );
  }

  @Put(':id')
  @ApiOperation({ summary: 'Modify an exist item' })
  @ApiParam({
    name: 'id',
    description: 'Item id',
    example: '507f1f77bcf86cd799439011',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Updated Item',
    type: ItemResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Invalid data',
  })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateDto,
  ): Promise<ApiResponseDto<ItemResponseDto>> {
    const item = await this.itemService.update(id, updateDto);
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
    type: ItemResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Invalid data',
  })
  async delete(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    await this.itemService.remove(id);
    return new ApiResponseDto(HttpStatus.OK, 'Item deleted successfully', null);
  }
}
