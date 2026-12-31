import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCategoryDto) {
    return this.prisma.orm.public.Category.create(dto);
  }

  findAll() {
    return this.prisma.orm.public.Category.all();
  }

  async findOne(id: number) {
    const category = await this.prisma.orm.public.Category.where({ id }).first();
    if (!category) {
      throw new NotFoundException(`Категория с id ${id} не найдена`);
    }
    return category;
  }

  async update(id: number, dto: UpdateCategoryDto) {
    await this.findOne(id);
    return this.prisma.orm.public.Category.where({ id }).updateFirst(dto);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.orm.public.Category.where({ id }).deleteFirst();
  }
}
