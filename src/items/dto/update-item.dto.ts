import { PartialType } from '@nestjs/swagger';
import { CreateItemDto } from './create-item.dto';

export class UpdateDto extends PartialType(CreateItemDto) {}
