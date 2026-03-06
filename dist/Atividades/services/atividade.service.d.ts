import { Repository } from 'typeorm';
import { Partida } from '../entities/atividade.entity';
export declare class PartidasService {
    private partidasRepository;
    constructor(partidasRepository: Repository<Partida>);
    findAll(): Promise<Partida[]>;
    findById(id: number): Promise<Partida>;
    findAllByExercicio(esporte: string): Promise<Partida>;
    findAllByLocal(local: string): Promise<Partida>;
    criar(partida: Partida): Promise<Partida>;
    atualizar(id: number, dados: Partial<Partida>): Promise<Partida>;
    delete(id: number): Promise<void>;
}
