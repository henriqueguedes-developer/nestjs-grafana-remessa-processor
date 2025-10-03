import { Module } from '@nestjs/common';
import { WorkerController } from './worker.controller';
import { WorkerService } from './worker.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Remessa } from './database/entities/remessa.entity';
import {
  PrometheusModule,
  makeCounterProvider, 
} from '@willsoto/nestjs-prometheus';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrometheusModule.register(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('POSTGRES_HOST'),
        port: configService.get<number>('POSTGRES_PORT'),
        username: configService.get<string>('POSTGRES_USER'),
        password: configService.get<string>('POSTGRES_PASSWORD'),
        database: configService.get<string>('POSTGRES_DB'),
        entities: [Remessa],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([Remessa]),
  ],
  controllers: [WorkerController],

  providers: [
    WorkerService,
     makeCounterProvider({
      name: 'remessa_linhas_processadas_total',
      help: 'Total de linhas de remessas processadas',
      labelNames: ['status'],
    }),
  ],
})
export class WorkerModule {}