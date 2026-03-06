import type { Account, Transaction, Card, Notification, UserProfile } from "@/src/domain/types";

export const MOCK_USER: UserProfile = {
  id: "usr-001",
  first_name: "Carlos",
  last_name: "Mendoza",
  document_type: "CC",
  document_number: "1234567890",
  phone: "+57 300 123 4567",
  role: "client",
  is_active: true,
  created_at: "2024-01-15T10:00:00Z",
};

export const MOCK_ACCOUNTS: Account[] = [
  {
    id: "acc-001",
    user_id: "usr-001",
    account_number: "4521890012345678",
    account_type: "savings",
    balance: 4_850_000,
    currency: "COP",
    status: "active",
    opened_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "acc-002",
    user_id: "usr-001",
    account_number: "4521890087654321",
    account_type: "checking",
    balance: 1_250_000,
    currency: "COP",
    status: "active",
    opened_at: "2024-03-01T10:00:00Z",
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "txn-001",
    from_account_id: "acc-001",
    to_account_id: undefined,
    transaction_type: "withdrawal",
    amount: 200_000,
    description: "Retiro cajero automático",
    reference_code: "TB-20260301-A1B2C3D4",
    status: "completed",
    created_at: "2026-03-01T09:30:00Z",
    completed_at: "2026-03-01T09:30:05Z",
  },
  {
    id: "txn-002",
    from_account_id: undefined,
    to_account_id: "acc-001",
    transaction_type: "deposit",
    amount: 1_500_000,
    description: "Pago nómina - Empresa XYZ",
    reference_code: "TB-20260228-E5F6G7H8",
    status: "completed",
    created_at: "2026-02-28T08:00:00Z",
    completed_at: "2026-02-28T08:00:10Z",
  },
  {
    id: "txn-003",
    from_account_id: "acc-001",
    to_account_id: "acc-ext-001",
    transaction_type: "transfer",
    amount: 350_000,
    description: "Transferencia a Juan García",
    reference_code: "TB-20260227-I9J0K1L2",
    status: "completed",
    created_at: "2026-02-27T15:45:00Z",
    completed_at: "2026-02-27T15:45:08Z",
  },
  {
    id: "txn-004",
    from_account_id: "acc-001",
    transaction_type: "payment",
    amount: 85_000,
    description: "Pago servicio de internet",
    reference_code: "TB-20260226-M3N4O5P6",
    status: "completed",
    created_at: "2026-02-26T11:00:00Z",
    completed_at: "2026-02-26T11:00:03Z",
  },
  {
    id: "txn-005",
    from_account_id: "acc-002",
    transaction_type: "payment",
    amount: 120_000,
    description: "Recarga celular Claro",
    reference_code: "TB-20260225-Q7R8S9T0",
    status: "completed",
    created_at: "2026-02-25T14:20:00Z",
    completed_at: "2026-02-25T14:20:05Z",
  },
];

export const MOCK_CARDS: Card[] = [
  {
    id: "card-001",
    account_id: "acc-001",
    card_type: "debit",
    card_number_masked: "**** **** **** 5678",
    cardholder_name: "CARLOS MENDOZA",
    expiry_date: "2028-12-01",
    status: "active",
  },
  {
    id: "card-002",
    account_id: "acc-001",
    card_type: "credit",
    card_number_masked: "**** **** **** 9012",
    cardholder_name: "CARLOS MENDOZA",
    expiry_date: "2027-06-01",
    credit_limit: 5_000_000,
    status: "active",
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "not-001",
    user_id: "usr-001",
    title: "Transferencia recibida",
    message: "Has recibido $1.500.000 COP por concepto de Pago nómina.",
    is_read: false,
    created_at: "2026-02-28T08:00:10Z",
  },
  {
    id: "not-002",
    user_id: "usr-001",
    title: "Pago exitoso",
    message: "Tu pago de $85.000 COP al servicio de internet fue procesado.",
    is_read: true,
    created_at: "2026-02-26T11:00:03Z",
  },
];
