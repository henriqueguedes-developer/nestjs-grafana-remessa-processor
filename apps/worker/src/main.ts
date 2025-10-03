// apps/worker/src/main.ts
import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
 
  const appContext = await NestFactory.createApplicationContext(WorkerModule);
  const configService = appContext.get(ConfigService);

  const rabbitUrl = configService.get<string>('RABBITMQ_URL');
  const queueName = configService.get<string>('RABBITMQ_QUEUE_REMESSAS');

 
  const app = await NestFactory.createMicroservice(WorkerModule, {
    transport: Transport.RMQ,
    options: {
      urls: [rabbitUrl],
      queue: queueName,
      queueOptions: {
        durable: true,
      },
      noAck: false,
    },
  });

  await app.listen(); 
  console.log('Worker está ouvindo a fila de remessas...');
}
bootstrap();