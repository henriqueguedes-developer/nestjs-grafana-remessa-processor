// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RemessasModule } from './remessas/remessas.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    RemessasModule, // Apenas importa o módulo de remessas
  ],
  controllers: [], // O AppController e AppService podem ser removidos
  providers: [],   // se não forem mais usados.
})
export class AppModule {}