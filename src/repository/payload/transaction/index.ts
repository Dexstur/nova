import { TransactionStatus, TransactionType } from 'generated/prisma/enums';

export type CreateTransactionPayload = {
  amount: number;
  type: TransactionType;
  walletAddress: string;
  status?: TransactionStatus;
  senderAddress?: string;
  reference?: string;
  beneficiaryAddress?: string;
};
