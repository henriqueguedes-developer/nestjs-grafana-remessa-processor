import { Injectable } from '@nestjs/common';
import csv from 'csv-parser'; 
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class WorkerService {
  processarArquivoLocal() {
    const filePath = path.join(process.cwd(), 'remessa-teste.csv');
    console.log(`[SERVICE] Lendo arquivo local de: ${filePath}`);

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
      
        console.log('Linha lida:', row); 
      })
      .on('end', () => {
        console.log('[SERVICE] Leitura do CSV concluída.');
      });
  }
}