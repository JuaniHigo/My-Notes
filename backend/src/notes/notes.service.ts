// backend/src/notes/notes.service.ts (Versión final con la lógica de filtrado corregida)

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { UsersService } from '../users/users.service';
import { TagsService } from '../tags/tags.service';

@Injectable()
export class NotesService {
  private readonly fixedUserId = 1;

  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,
    private readonly usersService: UsersService,
    private readonly tagsService: TagsService,
  ) {}

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const user = await this.usersService.findOne(this.fixedUserId);
    if (!user) {
      throw new NotFoundException('Test user not found. Cannot create note.');
    }

    const tags =
      createNoteDto.tags && createNoteDto.tags.length > 0
        ? await this.tagsService.findOrCreate(createNoteDto.tags)
        : [];

    const newNote = this.notesRepository.create({
      content: createNoteDto.content,
      user: user,
      tags: tags,
    });

    return this.notesRepository.save(newNote);
  }

async findAll(archivedStatus?: string, tagName?: string): Promise<Note[]> {
    const query = this.notesRepository.createQueryBuilder('note')
      // 1. Siempre cargamos TODAS las etiquetas de las notas que encontremos.
      .leftJoinAndSelect('note.tags', 'tag')
      // 2. Aplicamos los filtros base de usuario y estado.
      .where('note.userId = :userId', { userId: this.fixedUserId })
      .andWhere('note.archived = :isArchived', {
        isArchived: archivedStatus === 'true',
      });

    // 3. Si se filtra por etiqueta, añadimos una subconsulta construida con el QueryBuilder.
    if (tagName) {
      query.andWhere(subQuery => {
        const sub = subQuery
          .subQuery()
          .select('noteSub.id')
          .from(Note, 'noteSub')
          .innerJoin('noteSub.tags', 'tagSub')
          .where('tagSub.name = :tagName', { tagName });
        return 'note.id IN ' + sub.getQuery();
      });
    }

    return query.getMany();
  }

  async update(id: number, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const note = await this.notesRepository.findOne({
      where: { id, user: { id: this.fixedUserId } },
      relations: ['tags'],
    });

    if (!note) {
      throw new NotFoundException(`Note with ID "${id}" not found`);
    }

    if (updateNoteDto.content !== undefined) {
      note.content = updateNoteDto.content;
    }
    if (updateNoteDto.archived !== undefined) {
      note.archived = updateNoteDto.archived;
    }

    if (updateNoteDto.tags) {
      const newTags = await this.tagsService.findOrCreate(updateNoteDto.tags);
      const existingTagIds = new Set(note.tags.map((tag) => tag.id));
      newTags.forEach((tag) => {
        if (!existingTagIds.has(tag.id)) {
          note.tags.push(tag);
        }
      });
    }

    return this.notesRepository.save(note);
  }

  async remove(id: number): Promise<void> {
    const result = await this.notesRepository.delete({
      id,
      user: { id: this.fixedUserId },
    });

    if (result.affected === 0) {
      throw new NotFoundException(`Note with ID "${id}" not found`);
    }
  }
}