// backend/src/users/user.entity.ts
import { Note } from '../notes/note.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  // Relación: Un usuario puede tener muchas notas.
  @OneToMany(() => Note, (note) => note.user)
  notes: Note[];
}