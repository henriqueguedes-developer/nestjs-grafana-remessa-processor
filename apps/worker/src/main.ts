import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {

  const app = await NestFactory.create(WorkerModule);
  const configService = app.get(ConfigService);

  const rabbitUrl = configService.get<string>('RABBITMQ_URL');
  const queueName = configService.get<string>('RABBITMQ_QUEUE_REMESSAS');


  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [rabbitUrl],
      queue: queueName,
      queueOptions: { durable: true },
      noAck: false,
    },
  });

  await app.startAllMicroservices();
  await app.listen(3002); 
  console.log('Worker está rodando na porta 3002');
}
bootstrap();