// backend/src/notes/dto/create-note.dto.ts
import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator'; // <-- Añade IsArray, IsOptional

export class CreateNoteDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsArray() // Debe ser un array
  @IsString({ each: true }) // Cada elemento del array debe ser un string
  @IsOptional() // La propiedad es opcional
  tags?: string[];
}