import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import csv from 'csv-parser';
import * as fs from 'fs';
import * as path from 'path';
import { Repository } from 'typeorm';
import { Remessa } from './database/entities/remessa.entity';
import { RmqContext } from '@nestjs/microservices';
import { InjectMetric } from '@willsoto/nestjs-prometheus';
import { Counter } from 'prom-client';


@Injectable()
export class WorkerService {

  constructor(
    @InjectRepository(Remessa)
    private readonly remessaRepository: Repository<Remessa>,
    @InjectMetric('remessa_linhas_processadas_total')
    private readonly linhasProcessadasCounter: Counter<string>,
  ) { }


  async processarArquivoLocal(context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    const filePath = path.join(process.cwd(), 'remessa-teste.csv');

    console.log(`[SERVICE] Lendo arquivo local de: ${filePath}`);

    const stream = fs.createReadStream(filePath);
    stream
      .pipe(csv())
      .on('data', async (row) => {
        try {
          const novaRemessa = this.remessaRepository.create({
            valor: parseFloat(row.valor),
            cliente: row.cliente,
          });
          await this.remessaRepository.save(novaRemessa);
          this.linhasProcessadasCounter.inc({ status: 'sucesso' });

          console.log(` Linha salva com sucesso: Cliente ${row.cliente}`);
        } catch (error) {
          console.error(` Erro ao salvar a linha: ${JSON.stringify(row)}`, error);
        }
      })
      .on('end', () => {
        console.log('[SERVICE] Leitura e salvamento do CSV concluídos.');

        channel.ack(originalMsg);
        console.log('[SERVICE] Mensagem confirmada ');
      })
      .on('error', (error) => {
        this.linhasProcessadasCounter.inc({ status: 'falha' });
        console.error('[SERVICE] Erro CRÍTICO ao ler o stream do arquivo.', error);

        channel.nack(originalMsg);
        console.log('[SERVICE] Mensagem rejeitada (NACK).');
      });

  }
}
