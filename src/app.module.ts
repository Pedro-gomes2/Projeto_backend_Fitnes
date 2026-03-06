
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Partida } from './Atividades/entities/atividade.entity';
import { PartidasModule } from './Atividades/atividades.module';
import { PartidasController } from './Atividades/controllers/atividade.controller';
import { PartidasService } from './Atividades/services/atividade.service';


@Module({
   //Criação da conexão com o banco de dados
  imports: [ TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'db_7fit',
    entities: [Partida],
    //Synchronize é para sincronizar as funções, em produção deixamos a opção em false
    synchronize: true,
    logging:true,
  }),
  PartidasModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
