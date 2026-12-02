"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authApi } from "@/lib/api";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState(token ? "" : "El enlace de recuperación no es válido.");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (password !== confirmation) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
      router.replace("/login");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo restablecer la contraseña.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full rounded-3xl border border-slate-200 bg-[var(--panel)] p-7 shadow-sm md:p-9">
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG estático de la marca */}
      <img src="/images/trackflow-logo.svg" alt="TrackFlow" width={150} height={40} className="mb-5 h-10 w-auto" />
      <p className="text-xs font-semibold tracking-[0.18em] text-cyan-700 uppercase">Account recovery</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">Crea una nueva contraseña</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Elige una contraseña segura para volver a acceder a TrackFlow.</p>
      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <label className="block text-sm text-slate-800">Nueva contraseña<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-600" type="password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
        <label className="block text-sm text-slate-800">Confirmar contraseña<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-600" type="password" minLength={8} required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /></label>
        {error && <p className="text-sm text-rose-700">{error}</p>}
        <button className="w-full rounded-xl bg-cyan-700 px-4 py-3 font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={loading || !token} type="submit">{loading ? "Guardando..." : "Restablecer contraseña"}</button>
      </form>
      <Link className="mt-6 block text-center text-sm text-cyan-700 hover:text-cyan-900" href="/login">Volver al inicio de sesión</Link>
    </section>
  );
}

export default function ResetPasswordPage() {
  return <main className="mx-auto flex min-h-screen w-[min(500px,92%)] items-center py-10"><Suspense fallback={<p className="text-sm text-slate-600">Cargando enlace...</p>}><ResetPasswordForm /></Suspense></main>;
}