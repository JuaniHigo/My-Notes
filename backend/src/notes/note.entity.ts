// backend/src/notes/note.entity.ts (versión corregida)

import { User } from '../users/user.entity';
import { Tag } from '../tags/tag.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';

@Entity({ name: 'notes' })
export class Note {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  content: string;

  @Column({ default: false })
  archived: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.notes, { eager: false })
  user: User;

  // ESTA ES LA PARTE QUE FALTABA
  @ManyToMany(() => Tag, { cascade: true, eager: true })
  @JoinTable({ name: 'notes_tags' }) // Crea la tabla intermedia
  tags: Tag[];
}