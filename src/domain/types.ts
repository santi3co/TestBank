// ============================================================
// TESTBANK — Entidades del dominio
// ============================================================

export type UserRole = "client" | "support" | "admin";
export type AccountType = "savings" | "checking";
export type AccountStatus = "active" | "blocked" | "closed";
export type TransactionType = "transfer" | "payment" | "deposit" | "withdrawal";
export type TransactionStatus = "pending" | "completed" | "failed" | "reversed";
export type CardType = "debit" | "credit";
export type CardStatus = "active" | "blocked" | "expired" | "cancelled";

export interface UserProfile {
  id: string;
  first_name: string;
  last_name: string;
  document_type: string;
  document_number: string;
  phone?: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  account_type: AccountType;
  balance: number;
  currency: string;
  status: AccountStatus;
  opened_at: string;
}

export interface Transaction {
  id: string;
  from_account_id?: string;
  to_account_id?: string;
  transaction_type: TransactionType;
  amount: number;
  description?: string;
  reference_code: string;
  status: TransactionStatus;
  metadata?: Record<string, unknown>;
  created_at: string;
  completed_at?: string;
}

export interface Card {
  id: string;
  account_id: string;
  card_type: CardType;
  card_number_masked: string;
  cardholder_name: string;
  expiry_date: string;
  credit_limit?: number;
  status: CardStatus;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
