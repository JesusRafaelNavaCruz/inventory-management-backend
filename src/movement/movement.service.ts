import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Movement } from './schemas/movement.schema';
import { Model } from 'mongoose';
import {
  CreateMovementDto,
  MovementResponseDto,
  UpdateMovementDto,
} from './dto';

@Injectable()
export class MovementService {
  constructor(
    @InjectModel(Movement.name)
    private readonly movementModel: Model<MovementResponseDto>,
  ) {}

  async create(
    createMovementDto: CreateMovementDto,
  ): Promise<MovementResponseDto> {
    const newMovement = new this.movementModel({
      ...createMovementDto,
    });
    return await newMovement.save();
  }

  async findAll(): Promise<MovementResponseDto[]> {
    return await this.movementModel
      .find()
      .populate('item user location')
      .exec();
  }

  async findOne(id: string): Promise<MovementResponseDto> {
    const movement = await this.movementModel
      .findById(id)
      .populate('item user location')
      .exec();
    if (!movement) throw new NotFoundException(`Movement ${id} not found`);
    return movement;
  }

  async update(
    id: string,
    updateMovementDto: UpdateMovementDto,
  ): Promise<MovementResponseDto> {
    const movement = await this.movementModel
      .findByIdAndUpdate(id, updateMovementDto, { new: true })
      .exec();
    if (!movement) throw new NotFoundException(`Movement ${id} not found`);
    return movement;
  }

  async delete(id: string): Promise<MovementResponseDto> {
    const deleteMovement = await this.movementModel
      .findByIdAndDelete(id)
      .exec();
    if (!deleteMovement)
      throw new NotFoundException(`Movement ${id} not found`);
    return deleteMovement;
  }
}
