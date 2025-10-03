import { Test, TestingModule } from '@nestjs/testing';
import { RemessasService } from './remessas.service';

describe('RemessasService', () => {
  let service: RemessasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RemessasService],
    }).compile();

    service = module.get<RemessasService>(RemessasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
