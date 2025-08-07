// backend/src/tags/tags.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Tag } from './tag.entity';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private tagsRepository: Repository<Tag>,
  ) {}

  findAll(): Promise<Tag[]> {
    return this.tagsRepository.find();
  }

  async findOrCreate(tagNames: string[]): Promise<Tag[]> {
    // Busca las etiquetas que ya existen en la base de datos
    const existingTags = await this.tagsRepository.findBy({
      name: In(tagNames),
    });
    const existingTagNames = existingTags.map((tag) => tag.name);

    // Filtra para encontrar los nombres de las etiquetas que son nuevas
    const newTagNames = tagNames.filter(
      (name) => !existingTagNames.includes(name),
    );

    // Crea las nuevas etiquetas
    const newTags = newTagNames.map((name) =>
      this.tagsRepository.create({ name }),
    );
    await this.tagsRepository.save(newTags);

    // Devuelve una lista combinada de las etiquetas existentes y las recién creadas
    return [...existingTags, ...newTags];
  }
}