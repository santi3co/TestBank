"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Mail, Lock, Building2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Por favor ingresa tu correo y contraseña.");
      return;
    }

    setLoading(true);
    // Simulación de login — en producción usar Supabase Auth
    await new Promise((r) => setTimeout(r, 1000));

    if (email === "demo@testbank.co" && password === "demo1234") {
      router.push("/dashboard");
    } else {
      setError("Credenciales incorrectas. Usa demo@testbank.co / demo1234");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-[#0f2347] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 bg-white/10 rounded-2xl mb-4">
            <Building2 size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            Test<span className="text-blue-400">Bank</span>
          </h1>
          <p className="text-blue-200 text-sm mt-1">Banca Digital Segura</p>
        </div>

        {/* Card del formulario */}
        <div className="card p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Iniciar sesión</h2>
          <p className="text-sm text-gray-500 mb-6">Accede a tu cuenta bancaria</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Correo electrónico"
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail size={16} />}
              autoComplete="email"
            />

            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={16} />}
              autoComplete="current-password"
            />

            {error && (
              <div className="bg-red-50 border border-red-200 text-danger text-sm px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full mt-2" size="lg" loading={loading}>
              Ingresar
            </Button>
          </form>

          <div className="mt-6 p-3 bg-blue-50 rounded-lg text-center">
            <p className="text-xs text-blue-700 font-medium">Credenciales de prueba</p>
            <p className="text-xs text-blue-600 mt-1">demo@testbank.co · demo1234</p>
          </div>

          <div className="mt-4 text-center">
            <a href="#" className="text-sm text-accent hover:underline">
              ¿Olvidaste tu contraseña?
            </a>
          </div>
        </div>

        <p className="text-center text-blue-300 text-xs mt-6">
          © 2026 TestBank · Proyecto Académico · Ingeniería de Sistemas
        </p>
      </div>
    </div>
  );
}
