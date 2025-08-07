// backend/src/notes/notes.controller.ts

import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { Controller, Post, Body, Get, Query, Patch, Param, ParseIntPipe, Delete} from '@nestjs/common';
import { UpdateNoteDto } from './dto/update-note.dto';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  create(@Body() createNoteDto: CreateNoteDto) {
    return this.notesService.create(createNoteDto);
  }

  @Get()
  findAll(
    @Query('archived') archived: string,
    @Query('tag') tagName: string, // <-- Añade este nuevo parámetro
  ) {
    return this.notesService.findAll(archived, tagName); // <-- Pásalo al servicio
  }

@Patch(':id') // Maneja peticiones PATCH a /notes/1, /notes/2, etc.
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateNoteDto: UpdateNoteDto,
  ) {
    return this.notesService.update(id, updateNoteDto);
  }

  @Delete(':id') // Maneja peticiones DELETE a /notes/1, /notes/2, etc.
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.notesService.remove(id);
  }
}
