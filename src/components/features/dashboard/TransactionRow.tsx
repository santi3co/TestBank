import { cn, formatCurrency, formatDateTime } from "@/src/lib/utils";
import type { Transaction } from "@/src/domain/types";
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Banknote } from "lucide-react";
import { Badge } from "@/src/components/ui/Badge";

interface TransactionRowProps {
  transaction: Transaction;
  /** ID de la cuenta del usuario para determinar si es crédito o débito */
  userAccountIds: string[];
}

const TYPE_CONFIG = {
  transfer: { icon: ArrowLeftRight, label: "Transferencia" },
  payment: { icon: ArrowUpRight, label: "Pago" },
  deposit: { icon: ArrowDownLeft, label: "Depósito" },
  withdrawal: { icon: ArrowUpRight, label: "Retiro" },
};

const STATUS_BADGE: Record<string, "success" | "warning" | "danger" | "default"> = {
  completed: "success",
  pending: "warning",
  failed: "danger",
  reversed: "default",
};

const STATUS_LABELS: Record<string, string> = {
  completed: "Completada",
  pending: "Pendiente",
  failed: "Fallida",
  reversed: "Revertida",
};

export function TransactionRow({ transaction, userAccountIds }: TransactionRowProps) {
  const isCredit =
    transaction.transaction_type === "deposit" ||
    (transaction.to_account_id && userAccountIds.includes(transaction.to_account_id) &&
      !userAccountIds.includes(transaction.from_account_id ?? ""));

  const config = TYPE_CONFIG[transaction.transaction_type];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 rounded-lg px-2 transition-colors">
      {/* Icono */}
      <div
        className={cn(
          "h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0",
          isCredit ? "bg-green-100" : "bg-red-100"
        )}
      >
        <Icon size={16} className={isCredit ? "text-success" : "text-danger"} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">
          {transaction.description ?? config.label}
        </p>
        <p className="text-xs text-gray-400">{formatDateTime(transaction.created_at)}</p>
      </div>

      {/* Estado + monto */}
      <div className="text-right flex-shrink-0">
        <p
          className={cn(
            "text-sm font-semibold",
            isCredit ? "text-success" : "text-danger"
          )}
        >
          {isCredit ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>
        <Badge variant={STATUS_BADGE[transaction.status]} className="mt-0.5">
          {STATUS_LABELS[transaction.status]}
        </Badge>
      </div>
    </div>
  );
}
