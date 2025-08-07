// backend/src/tags/tags.controller.ts
import { Controller, Get } from '@nestjs/common'; // <-- Añade Get
import { TagsService } from './tags.service';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Get() // <-- Añade este método
  findAll() {
    return this.tagsService.findAll();
  }
}