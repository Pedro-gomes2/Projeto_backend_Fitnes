import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Partida } from './entities/atividade.entity';
import { PartidasService } from './services/atividade.service';
import { PartidasController } from './controllers/atividade.controller';


@Module({
  imports: [TypeOrmModule.forFeature([Partida])],
  providers: [PartidasService],
  controllers: [PartidasController],
  exports: []
})
export class PartidasModule {}