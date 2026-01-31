import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { License } from './schema/license.schema';
import { Model } from 'mongoose';
import { CreateLicenseDto, LicenseResponseDto, UpdateLicenseDto } from './dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class LicenseService {
  constructor(
    @InjectModel(License.name)
    private readonly licenseModel: Model<LicenseResponseDto>,
  ) {}

  async create(createDto: CreateLicenseDto): Promise<LicenseResponseDto> {
    const license = new this.licenseModel(createDto);
    const save = await license.save();
    return plainToInstance(LicenseResponseDto, save.toObject());
  }

  async findAll(
    limit = 10,
    offset = 0,
  ): Promise<{ data: LicenseResponseDto[]; total: number }> {
    const [licenses, total] = await Promise.all([
      this.licenseModel.find().skip(offset).limit(limit).lean().exec(),
      this.licenseModel.countDocuments().exec(),
    ]);

    return {
      data: licenses.map((license) =>
        plainToInstance(LicenseResponseDto, license),
      ),
      total,
    };
  }

  async findOne(id: string): Promise<LicenseResponseDto> {
    const license = await this.licenseModel.findById(id).exec();
    if (!license) throw new NotFoundException(`License ${id} not found`);
    return plainToInstance(LicenseResponseDto, license.toObject());
  }

  async updated(
    id: string,
    updateDto: UpdateLicenseDto,
  ): Promise<LicenseResponseDto> {
    const isLicense = await this.licenseModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
    if (!isLicense) throw new NotFoundException(`License ${id} not found`);
    return plainToInstance(LicenseResponseDto, isLicense.toObject());
  }

  async remove(id: string): Promise<void> {
    const deletedLicense = await this.licenseModel.findByIdAndDelete(id).exec();
    if (!deletedLicense) throw new NotFoundException(`License ${id} not found`);
  }
}
