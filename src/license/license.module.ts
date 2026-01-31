import { Module } from '@nestjs/common';
import { LicenseController } from './license.controller';
import { LicenseService } from './license.service';
import { MongooseModule } from '@nestjs/mongoose';
import { License, LicenseSchema } from './schema/license.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: License.name, schema: LicenseSchema }]),
  ],
  controllers: [LicenseController],
  providers: [LicenseService],
})
export class LicenseModule {}
