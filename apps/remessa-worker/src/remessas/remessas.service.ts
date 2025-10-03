import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { CreateRemessaDto } from './dto/create-remessa.dto';

@Injectable()
export class RemessasService {
  constructor(
   
    @Inject('REMESSA_SERVICE') private readonly client: ClientProxy,
   
    private readonly configService: ConfigService,
  ) {}

  create(createRemessaDto: CreateRemessaDto) {

    const eventName = this.configService.get<string>(
      'RABBITMQ_EVENT_PROCESSAR_REMESSA',
    );


    this.client.emit(eventName, createRemessaDto);

    console.log(`[API] Nova remessa enviada para a fila: ${createRemessaDto.fileUrl}`);
    
    return {
      message: 'Sua remessa foi recebida e está na fila para processamento.',
    };
  }


}