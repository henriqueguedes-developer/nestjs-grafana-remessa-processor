
import { Controller } from '@nestjs/common';
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { WorkerService } from './worker.service';


@Controller()
export class WorkerController {
  constructor(private readonly workerService: WorkerService) { }

  @EventPattern('remessa_processar')

  handleRemessaProcessar(
    @Payload() data: { fileUrl: string },
    @Ctx() context: RmqContext,
  ) {
    console.log(`[WORKER] Mensagem recebida! URL: ${data.fileUrl}`);

    this.workerService.processarArquivoLocal(context);
  }
}