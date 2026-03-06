import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Partida } from '../entities/atividade.entity';

@Injectable()
export class PartidasService {

  constructor(
    @InjectRepository(Partida)
    private partidasRepository: Repository<Partida>,
  ) {}
//buscar todos
  async findAll(): Promise<Partida[]> {
    return this.partidasRepository.find();
  }
//buscar por ID
  async findById(id: number): Promise<Partida> {
    const partida = await this.partidasRepository.findOne({
      where: { id }
    });

    if (!partida) {
      throw new NotFoundException('Partida não encontrada');
    }

    return partida;
  }
//buscar por exercio 
  async findAllByExercicio(esporte: string):Promise<Partida>{
    const atividade = await this.partidasRepository.findOne({where:{esporte: ILike(`%${esporte}%`)}});

    if(!atividade){
        throw new NotFoundException('Esporte não encontrado');
    }
    
    return atividade;

    }
// buscar por local
    async findAllByLocal(local: string):Promise<Partida>{

        const lugar = await this.partidasRepository.findOne({where:{local: ILike(`%${local}%`)}});
        
        if(!lugar){
            throw new NotFoundException('Local não encontrado');
        }
        return lugar;
    }
//Criar Partid
  async criar(partida: Partida): Promise<Partida> {
    return this.partidasRepository.save(partida);
  }

  async atualizar(id: number, dados: Partial<Partida>): Promise<Partida> {
    const partida = await this.findById(id);

    Object.assign(partida, dados);

    return this.partidasRepository.save(partida);
  }

  async delete(id: number): Promise<void> {
    const partida = await this.findById(id);

    await this.partidasRepository.remove(partida);
  }

}