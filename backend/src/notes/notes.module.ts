// backend/src/notes/notes.module.ts (versión corregida)
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';
import { Note } from './note.entity';
import { UsersModule } from '../users/users.module';
import { TagsModule } from '../tags/tags.module'; // <-- 1. Importa el TagsModule

@Module({
  imports: [
    TypeOrmModule.forFeature([Note]),
    UsersModule,
    TagsModule, // <-- 2. Añádelo al array de imports
  ],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}