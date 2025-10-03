import { Test, TestingModule } from '@nestjs/testing';
import { RemessasController } from './remessas.controller';
import { RemessasService } from './remessas.service';

describe('RemessasController', () => {
  let controller: RemessasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RemessasController],
      providers: [RemessasService],
    }).compile();

    controller = module.get<RemessasController>(RemessasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
