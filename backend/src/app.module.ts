// backend/src/app.module.ts (versión corregida)
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotesModule } from './notes/notes.module';
import { UsersModule } from './users/users.module'; // Se importa una sola vez
import { TagsModule } from './tags/tags.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '18171620juan', // Tu contraseña
      database: 'notes_app_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    NotesModule,
    UsersModule,
    TagsModule, // Se declara una sola vez aquí
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}