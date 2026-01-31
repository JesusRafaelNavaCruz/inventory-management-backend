import { Injectable, NotFoundException } from '@nestjs/common';
import { Item } from './schemas/item.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CreateItemDto, ItemResponseDto, UpdateDto } from './dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item.name) private itemModel: Model<ItemResponseDto>,
  ) {}

  async create(createItemDto: CreateItemDto): Promise<ItemResponseDto> {
    const item = new this.itemModel(createItemDto);
    const save = await item.save();
    return plainToInstance(ItemResponseDto, save.toObject());
  }

  async findAll(
    limit = 10,
    offset = 0,
  ): Promise<{ data: ItemResponseDto[]; total: number }> {
    const [items, total] = await Promise.all([
      this.itemModel.find().skip(offset).limit(limit).lean().exec(),
      this.itemModel.countDocuments().exec(),
    ]);

    return {
      data: items.map((item) => plainToInstance(ItemResponseDto, item)),
      total,
    };
  }

  async findOne(id: string): Promise<ItemResponseDto> {
    const item = await this.itemModel.findById(id).exec();
    if (!item) throw new NotFoundException(`Item #${id} not found`);
    return plainToInstance(ItemResponseDto, item.toObject());
  }

  async update(id: string, updateDto: UpdateDto): Promise<ItemResponseDto> {
    const updated = await this.itemModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
    if (!updated) throw new NotFoundException(`Item #${id} not found`);
    return plainToInstance(ItemResponseDto, updated.toObject());
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.itemModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException(`Item #${id} not found`);
  }
}
