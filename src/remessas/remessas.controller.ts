import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RemessasService } from './remessas.service';
import { CreateRemessaDto } from './dto/create-remessa.dto';
import { UpdateRemessaDto } from './dto/update-remessa.dto';

@Controller('remessas')
export class RemessasController {
  constructor(private readonly remessasService: RemessasService) {}

  @Post()
  create(@Body() createRemessaDto: CreateRemessaDto) {
    return this.remessasService.create(createRemessaDto);
  }
 
}
