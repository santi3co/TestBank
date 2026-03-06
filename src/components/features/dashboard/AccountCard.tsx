import { cn, formatCurrency, maskAccountNumber } from "@/src/lib/utils";
import type { Account } from "@/src/domain/types";
import { Wallet, CreditCard } from "lucide-react";
import { Badge } from "@/src/components/ui/Badge";

interface AccountCardProps {
  account: Account;
  className?: string;
}

const TYPE_LABELS: Record<string, string> = {
  savings: "Cuenta de Ahorros",
  checking: "Cuenta Corriente",
};

export function AccountCard({ account, className }: AccountCardProps) {
  return (
    <div
      className={cn(
        "card p-5 flex flex-col gap-4 hover:shadow-md transition-shadow cursor-pointer",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center">
            {account.account_type === "savings" ? (
              <Wallet size={20} className="text-primary" />
            ) : (
              <CreditCard size={20} className="text-primary" />
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800">
              {TYPE_LABELS[account.account_type]}
            </p>
            <p className="text-xs text-gray-400">{maskAccountNumber(account.account_number)}</p>
          </div>
        </div>
        <Badge variant={account.status === "active" ? "success" : "danger"}>
          {account.status === "active" ? "Activa" : "Bloqueada"}
        </Badge>
      </div>

      <div>
        <p className="text-xs text-gray-500 mb-0.5">Saldo disponible</p>
        <p className="text-2xl font-bold text-primary">
          {formatCurrency(account.balance, account.currency)}
        </p>
        <p className="text-xs text-gray-400">{account.currency}</p>
      </div>
    </div>
  );
}
