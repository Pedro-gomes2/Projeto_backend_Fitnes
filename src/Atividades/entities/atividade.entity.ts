
import { Transform, TransformFnParams } from 'class-transformer';
import { IsNotEmpty, Length } from 'class-validator';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({name:"tb_partidas"})
export class Partida{

  @PrimaryGeneratedColumn()
  id: number;


  @Transform(({value}: TransformFnParams)=> value?.trim())// remover  o espaço em branco no ini/fim.
  @IsNotEmpty()//força digitação // ate aqui é a validação de dados
  @Column({length:100,nullable:false})
  esporte: string;

  @Transform(({value}: TransformFnParams)=> value?.trim())// remover  o espaço em branco no ini/fim.
  @IsNotEmpty({message:"O Texto é Obrigatório"})//força digitação // ate aqui é a validação de dados
  @Length(10,1000,{message:"O Texto deve ter entre 10 e 1000 caracteres"})
  @Column()
  local: string;

  @IsNotEmpty({message:"A Data é Obrigatório"})
  @Column({ type: 'date' })
  data: Date;

  @IsNotEmpty({message:"O Horario é Obrigatório"})
  @Column()
  horario: string;

  @IsNotEmpty({message:"A Quantidade é Obrigatório"})
  @Column()
  quantidadeJogadores: number;

  @IsNotEmpty({message:"O Texto é Obrigatório"})
  @Column()
  organizador: string;

}
