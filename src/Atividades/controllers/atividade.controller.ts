import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { PartidasService } from '../services/atividade.service';
import { Partida } from '../entities/atividade.entity';

@Controller('/partidas')
export class PartidasController {

  constructor(private readonly partidasService: PartidasService) {}

  @Get()
  findAll(): Promise<Partida[]> {
    return this.partidasService.findAll();
  }

  @Get('/:id')
  findById(@Param('id') id: number): Promise<Partida> {
    return this.partidasService.findById(id);
  }

  @Get('/esporte/:esporte')
  findAllByExercicio(@Param('esporte') esporte: string): Promise<Partida> {
    return this.partidasService.findAllByExercicio(esporte);
  }

  @Get('/local/:local')
  findAllByLocal(@Param('local') local: string): Promise<Partida> {
    return this.partidasService.findAllByLocal(local);
  }


  @Post()
  criar(@Body() partida: Partida): Promise<Partida> {
    return this.partidasService.criar(partida);
  }

  @Put('/:id')
  atualizar(@Param('id') id: number, @Body() dados: Partial<Partida>): Promise<Partida> {
    return this.partidasService.atualizar(id, dados);
  }

  @Delete('/:id')
  delete(@Param('id') id: number): Promise<void> {
    return this.partidasService.delete(id);
  }

}


