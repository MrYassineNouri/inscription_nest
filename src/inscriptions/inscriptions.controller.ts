import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { InscriptionsService } from './inscriptions.service';
import { CreateInscriptionDto } from './dto/create-inscription.dto';

@ApiTags('Inscriptions')
@Controller('inscriptions')
export class InscriptionsController {
  constructor(private readonly service: InscriptionsService) {}

  @Post()
  @ApiOperation({ summary: 'Inscrire un étudiant à un cours' })
  create(@Body() dto: CreateInscriptionDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les inscriptions' })
  findAll() {
    return this.service.findAll();
  }
}