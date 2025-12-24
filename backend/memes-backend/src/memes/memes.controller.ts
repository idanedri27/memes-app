import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';

import { MemesService } from './memes.service';
import { CreateMemeDto } from './create-meme.dto';
import { UpdateMemeDto } from './update-meme.dto';
import { Meme } from './meme.schema';

@Controller('memes')
export class MemesController {
  constructor(private readonly memesService: MemesService) {}

  // 🔹 GET /memes?page=1&limit=10
  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ): Promise<Meme[]> {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    return this.memesService.findAllPaginated(pageNumber, limitNumber);
  }

  // 🔹 POST /memes
  @Post()
  create(@Body() createMemeDto: CreateMemeDto): Promise<Meme> {
    return this.memesService.create(createMemeDto);
  }

  // 🔹 PUT /memes/:id
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMemeDto,
  ): Promise<Meme | null> {
    return this.memesService.update(id, dto);
  }
}
