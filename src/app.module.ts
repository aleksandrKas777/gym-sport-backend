import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {ConfigModule} from "@nestjs/config";
import { CategoriesModule } from './categories/categories.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ExercisesModule } from './exercises/exercises.module.js';

@Module({
  imports: [
      ConfigModule.forRoot({isGlobal: true}),
      CategoriesModule,
      PrismaModule,
      ExercisesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
