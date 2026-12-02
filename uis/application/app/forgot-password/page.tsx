"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { authApi } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await authApi.forgotPassword(email);
      setSent(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo procesar la solicitud.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-[min(500px,92%)] items-center py-10">
      <section className="w-full rounded-3xl border border-slate-200 bg-[var(--panel)] p-7 shadow-sm md:p-9">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG estático de la marca */}
        <img src="/images/trackflow-logo.svg" alt="TrackFlow" width={150} height={40} className="mb-5 h-10 w-auto" />
        <p className="text-xs font-semibold tracking-[0.18em] text-cyan-700 uppercase">Account recovery</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Recupera tu contraseña</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Introduce tu email corporativo y te enviaremos instrucciones para continuar.</p>
        {sent ? <p className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-700">Si esa dirección está registrada, recibirás un correo con instrucciones para restablecer tu contraseña.</p> : <form className="mt-7 space-y-5" onSubmit={handleSubmit}><label className="block text-sm text-slate-800">Email<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-600" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>{error && <p className="text-sm text-rose-700">{error}</p>}<button className="w-full rounded-xl bg-cyan-700 px-4 py-3 font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={loading} type="submit">{loading ? "Enviando..." : "Enviar instrucciones"}</button></form>}
        <Link className="mt-6 block text-center text-sm text-cyan-700 hover:text-cyan-900" href="/login">Volver al inicio de sesión</Link>
      </section>
    </main>
  );
}