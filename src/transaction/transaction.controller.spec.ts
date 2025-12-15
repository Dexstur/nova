import { Test, TestingModule } from '@nestjs/testing';
import { TransactionController } from './transaction.controller';
import { TransactionFundService } from './service/fund.service';
import { TransactionDebitService } from './service/debit.service';
import { TransactionQueryService } from './service/query.service';

describe('TransactionController', () => {
  let controller: TransactionController;

  const mockFundService = {
    fund: jest.fn(),
  };

  const mockDebitService = {
    transfer: jest.fn(),
  };

  const mockQueryService = {
    history: jest.fn(),
    logs: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransactionController],
      providers: [
        {
          provide: TransactionFundService,
          useValue: mockFundService,
        },
        {
          provide: TransactionDebitService,
          useValue: mockDebitService,
        },
        {
          provide: TransactionQueryService,
          useValue: mockQueryService,
        },
      ],
    }).compile();

    controller = module.get<TransactionController>(TransactionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
