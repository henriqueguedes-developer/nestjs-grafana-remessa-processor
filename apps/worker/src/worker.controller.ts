
import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { WorkerService } from './worker.service';

@Controller()
export class WorkerController {
  constructor(private readonly workerService: WorkerService) {}


  @EventPattern('remessa_processar')
  handleRemessaProcessar(@Payload() data: { fileUrl: string }) {
  
    console.log(`[WORKER] Mensagem recebida!`);
    console.log(`[WORKER] Processar arquivo da URL: ${data.fileUrl}`);

    // Por enquanto, vamos apenas logar. A lógica de baixar o arquivo virá depois.
    // return this.workerService.handleRemessa(data);
  }
}