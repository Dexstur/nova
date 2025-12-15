import { Test, TestingModule } from '@nestjs/testing';
import { WalletService } from './wallet.service';
import { WalletRepository } from 'src/repository/repo/wallet.repo';
import { NotFoundException } from '@nestjs/common';
import { Currency } from 'src/types';

describe('WalletService', () => {
  let service: WalletService;
  let repository: WalletRepository;

  const mockWalletRepository = {
    create: jest.fn(),
    findByAddress: jest.fn(),
    list: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WalletService,
        {
          provide: WalletRepository,
          useValue: mockWalletRepository,
        },
      ],
    }).compile();

    service = module.get<WalletService>(WalletService);
    repository = module.get<WalletRepository>(WalletRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a wallet successfully', async () => {
      const createWalletDto = { currency: Currency.USD };
      const mockWallet = {
        id: 1,
        address: '1100001001',
        balance: 0,
        currency: Currency.USD,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockWalletRepository.create.mockResolvedValue(mockWallet);

      const result = await service.create(createWalletDto);

      expect(result).toEqual({
        message: 'Wallet created',
        data: mockWallet,
      });
      expect(repository.create).toHaveBeenCalledWith(createWalletDto);
      expect(repository.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('getByAddress', () => {
    it('should return a wallet when found', async () => {
      const getWalletDto = { address: '1100001001' };
      const mockWallet = {
        id: 1,
        address: '1100001001',
        balance: 100,
        currency: Currency.USD,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockWalletRepository.findByAddress.mockResolvedValue(mockWallet);

      const result = await service.getByAddress(getWalletDto);

      expect(result).toEqual({
        message: 'Wallet fetched',
        data: mockWallet,
      });
      expect(repository.findByAddress).toHaveBeenCalledWith(
        getWalletDto.address,
      );
      expect(repository.findByAddress).toHaveBeenCalledTimes(1);
    });

    it('should throw NotFoundException when wallet not found', async () => {
      const getWalletDto = { address: '9999999999' };

      mockWalletRepository.findByAddress.mockResolvedValue(null);

      await expect(service.getByAddress(getWalletDto)).rejects.toThrow(
        NotFoundException,
      );
      await expect(service.getByAddress(getWalletDto)).rejects.toThrow(
        'Wallet not found',
      );
      expect(repository.findByAddress).toHaveBeenCalledWith(
        getWalletDto.address,
      );
    });
  });

  describe('list', () => {
    it('should return an array of wallets', async () => {
      const mockWallets = [
        {
          id: 1,
          address: '1100001001',
          balance: 100,
          currency: Currency.USD,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          address: '1100001002',
          balance: 200,
          currency: Currency.BTC,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockWalletRepository.list.mockResolvedValue(mockWallets);

      const result = await service.list();

      expect(result).toEqual({
        message: 'Wallet list',
        data: mockWallets,
      });
      expect(repository.list).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no wallets exist', async () => {
      mockWalletRepository.list.mockResolvedValue([]);

      const result = await service.list();

      expect(result).toEqual({
        message: 'Wallet list',
        data: [],
      });
      expect(repository.list).toHaveBeenCalledTimes(1);
    });
  });
});
