export interface ContractError extends Error {
  code?: string;
  reason?: string;
  transaction?: any;
}

export interface TransactionState {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error?: ContractError;
  hash?: string;
}