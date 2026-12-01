import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EtudiantsService } from './etudiants.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';

@ApiTags('Étudiants')
@Controller('etudiants')
export class EtudiantsController {
  constructor(private readonly service: EtudiantsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un étudiant' })
  create(@Body() dto: CreateEtudiantDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les étudiants' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Trouver un étudiant par ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}