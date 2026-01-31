import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  CreateLocationDto,
  LocationResponseDto,
  UpdateLocationDto,
} from './dto';
import { Location } from './schemas/location.schema';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class LocationsService {
  constructor(
    @InjectModel(Location.name)
    private readonly locationModel: Model<LocationResponseDto>,
  ) {}

  async create(
    createLocationDto: CreateLocationDto,
  ): Promise<LocationResponseDto> {
    const location = new this.locationModel(createLocationDto);
    const save = await location.save();
    return plainToInstance(LocationResponseDto, save.toObject());
  }

  async findAll(
    limit = 10,
    offset = 0,
  ): Promise<{ data: LocationResponseDto[]; total: number }> {
    const [locations, total] = await Promise.all([
      this.locationModel.find().skip(offset).limit(limit).lean().exec(),
      this.locationModel.countDocuments().exec(),
    ]);

    return {
      data: locations.map((location) =>
        plainToInstance(LocationResponseDto, location),
      ),
      total,
    };
  }

  async findOne(id: string): Promise<LocationResponseDto> {
    const location = await this.locationModel.findById(id).exec();
    if (!location) throw new NotFoundException(`Location ${id} not found`);
    return plainToInstance(LocationResponseDto, location.toObject());
  }

  async update(
    id: string,
    updateDto: UpdateLocationDto,
  ): Promise<LocationResponseDto> {
    const isLocation = await this.locationModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
    if (!isLocation) throw new NotFoundException(`Location ${id} not found`);
    return plainToInstance(LocationResponseDto, isLocation.toObject());
  }

  async remove(id: string): Promise<void> {
    const deletedItem = await this.locationModel.findByIdAndDelete(id).exec();
    if (!deletedItem) throw new NotFoundException(`Location ${id} not found`);
  }
}
