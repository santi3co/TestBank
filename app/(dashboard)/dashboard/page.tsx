import { AccountCard } from "@/src/components/features/dashboard/AccountCard";
import { TransactionRow } from "@/src/components/features/dashboard/TransactionRow";
import { Button } from "@/src/components/ui/Button";
import { MOCK_ACCOUNTS, MOCK_TRANSACTIONS, MOCK_USER } from "@/src/lib/mock-data";
import { formatCurrency } from "@/src/lib/utils";
import { ArrowLeftRight, Plus, TrendingUp } from "lucide-react";

const totalBalance = MOCK_ACCOUNTS.reduce((sum, acc) => sum + acc.balance, 0);
const userAccountIds = MOCK_ACCOUNTS.map((a) => a.id);

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Encabezado */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Hola, {MOCK_USER.first_name} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Aquí tienes un resumen de tu actividad financiera
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Plus size={16} />
            Nueva cuenta
          </Button>
          <Button size="sm">
            <ArrowLeftRight size={16} />
            Transferir
          </Button>
        </div>
      </div>

      {/* Tarjeta de saldo total */}
      <div className="bg-gradient-to-r from-primary to-[#2563EB] rounded-card p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-200 text-sm font-medium">Saldo total consolidado</p>
            <p className="text-4xl font-bold mt-1">{formatCurrency(totalBalance)}</p>
            <p className="text-blue-300 text-xs mt-1">COP · {MOCK_ACCOUNTS.length} cuentas activas</p>
          </div>
          <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center">
            <TrendingUp size={24} className="text-white" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-blue-200 text-xs">Ingresos del mes</p>
            <p className="text-white font-semibold text-lg mt-0.5">{formatCurrency(1_500_000)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-blue-200 text-xs">Gastos del mes</p>
            <p className="text-white font-semibold text-lg mt-0.5">{formatCurrency(755_000)}</p>
          </div>
        </div>
      </div>

      {/* Cuentas */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">Mis Cuentas</h2>
          <a href="/dashboard/accounts" className="text-sm text-accent hover:underline">
            Ver todas
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_ACCOUNTS.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      </section>

      {/* Transacciones recientes */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">Movimientos Recientes</h2>
          <a href="/dashboard/transactions" className="text-sm text-accent hover:underline">
            Ver todos
          </a>
        </div>
        <div className="card p-4">
          {MOCK_TRANSACTIONS.map((tx) => (
            <TransactionRow key={tx.id} transaction={tx} userAccountIds={userAccountIds} />
          ))}
        </div>
      </section>

      {/* Acciones rápidas */}
      <section>
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Acciones Rápidas</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Transferir", href: "/dashboard/transfers", color: "bg-blue-50 text-blue-700" },
            { label: "Pagar servicio", href: "/dashboard/payments", color: "bg-green-50 text-green-700" },
            { label: "Mis tarjetas", href: "/dashboard/cards", color: "bg-purple-50 text-purple-700" },
            { label: "Beneficiarios", href: "/dashboard/beneficiaries", color: "bg-orange-50 text-orange-700" },
          ].map(({ label, href, color }) => (
            <a
              key={label}
              href={href}
              className={`card p-4 text-center text-sm font-medium hover:shadow-md transition-shadow ${color}`}
            >
              {label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
