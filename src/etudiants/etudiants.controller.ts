import { Controller, Get, Post, Body, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EtudiantsService } from './etudiants.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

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

    @Patch(':id')
  @ApiOperation({ summary: 'Modifier un étudiant' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() dto: UpdateEtudiantDto
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un étudiant' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}