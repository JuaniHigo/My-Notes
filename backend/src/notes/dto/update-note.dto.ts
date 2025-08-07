// backend/src/notes/dto/update-note.dto.ts

import { PartialType } from '@nestjs/mapped-types';
import { CreateNoteDto } from './create-note.dto';
import { IsBoolean, IsOptional } from 'class-validator'; // <-- 1. Importa los validadores

export class UpdateNoteDto extends PartialType(CreateNoteDto) {
  @IsBoolean() // Valida que el valor sea un booleano (true o false)
  @IsOptional() // Indica que esta propiedad no es obligatoria en la petición
  archived?: boolean;
}