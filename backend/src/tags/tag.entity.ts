// backend/src/tags/tag.entity.ts
import { Note } from '../notes/note.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';

@Entity({ name: 'tags' })
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true }) // Cada etiqueta debe tener un nombre único
  name: string;

  @ManyToMany(() => Note, (note) => note.tags)
  notes: Note[];
}