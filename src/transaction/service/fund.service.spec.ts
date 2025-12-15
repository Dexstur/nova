import { Test, TestingModule } from '@nestjs/testing';
import { TransactionFundService } from './fund.service';
import { TransactionRepository } from 'src/repository/repo/transaction.repo';
import { WalletRepository } from 'src/repository/repo/wallet.repo';
import { UnprocessableEntityException } from '@nestjs/common';
import { TransactionType } from 'generated/prisma/enums';
import { Currency } from 'src/types';

describe('TransactionFundService', () => {
  let service: TransactionFundService;
  let transactionRepository: TransactionRepository;
  let walletRepository: WalletRepository;

  const mockTransactionRepository = {
    create: jest.fn(),
  };

  const mockWalletRepository = {
    findByAddress: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionFundService,
        {
          provide: TransactionRepository,
          useValue: mockTransactionRepository,
        },
        {
          provide: WalletRepository,
          useValue: mockWalletRepository,
        },
      ],
    }).compile();

    service = module.get<TransactionFundService>(TransactionFundService);
    transactionRepository = module.get<TransactionRepository>(
      TransactionRepository,
    );
    walletRepository = module.get<WalletRepository>(WalletRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('fund', () => {
    it('should fund a wallet successfully', async () => {
      const fundDto = {
        address: '1100001001',
        amount: 100,
      };

      const mockWallet = {
        id: 1,
        address: '1100001001',
        balance: 0,
        currency: Currency.USD,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockTransaction = {
        id: 1,
        amount: 100,
        reference: 'clxxx123456',
        walletAddress: '1100001001',
        type: TransactionType.CREDIT,
        status: 'SUCCESS',
        beneficiaryAddress: null,
        senderAddress: null,
        meta: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockWalletRepository.findByAddress.mockResolvedValue(mockWallet);
      mockTransactionRepository.create.mockResolvedValue(mockTransaction);

      const result = await service.fund(fundDto);

      expect(result).toEqual({
        message: 'Funding successful',
        data: mockTransaction,
      });
      expect(walletRepository.findByAddress).toHaveBeenCalledWith(
        fundDto.address,
      );
      expect(transactionRepository.create).toHaveBeenCalledWith({
        walletAddress: fundDto.address,
        type: TransactionType.CREDIT,
        amount: fundDto.amount,
      });
    });

    it('should throw error when wallet does not exist', async () => {
      const fundDto = {
        address: '9999999999',
        amount: 100,
      };

      mockWalletRepository.findByAddress.mockResolvedValue(null);

      await expect(service.fund(fundDto)).rejects.toThrow(
        UnprocessableEntityException,
      );
      await expect(service.fund(fundDto)).rejects.toThrow(
        'Invalid wallet address',
      );
      expect(walletRepository.findByAddress).toHaveBeenCalledWith(
        fundDto.address,
      );
      expect(transactionRepository.create).not.toHaveBeenCalled();
    });

    it('should fund with custom reference', async () => {
      const fundDto = {
        address: '1100001001',
        amount: 50,
        reference: 'CUSTOM_REF_123',
      };

      const mockWallet = {
        id: 1,
        address: '1100001001',
        balance: 100,
        currency: Currency.USD,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockTransaction = {
        id: 2,
        amount: 50,
        reference: 'CUSTOM_REF_123',
        walletAddress: '1100001001',
        type: TransactionType.CREDIT,
        status: 'SUCCESS',
        beneficiaryAddress: null,
        senderAddress: null,
        meta: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockWalletRepository.findByAddress.mockResolvedValue(mockWallet);
      mockTransactionRepository.create.mockResolvedValue(mockTransaction);

      const result = await service.fund(fundDto);

      expect(result.data.reference).toBe(fundDto.reference);
      expect(transactionRepository.create).toHaveBeenCalledWith({
        walletAddress: fundDto.address,
        type: TransactionType.CREDIT,
        amount: fundDto.amount,
        reference: fundDto.reference,
      });
    });
  });
});
