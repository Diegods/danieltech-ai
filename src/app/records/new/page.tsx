"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const categories = [
  "Materiais recicláveis",
  "Resíduos orgânicos",
  "Embalagens",
  "Papel e cartão",
  "Plástico",
  "Metal",
  "Resíduos eletrónicos",
  "Outros",
];

const locations = [
  "Unidade Norte",
  "Unidade Centro",
  "Unidade Sul",
  "Armazém central",
];

const destinations = [
  "Reciclagem",
  "Reutilização",
  "Recolha especializada",
  "A validar",
];

export default function NewRecordPage() {
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);

    const record = {
      id: `DR-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
      category: formData.get("category"),
      quantity: Number(formData.get("quantity")),
      unit: formData.get("unit"),
      location: formData.get("location"),
      date: formData.get("date"),
      description: formData.get("description"),
      destination: formData.get("destination"),
      status: "Registado",
      createdAt: new Date().toISOString(),
    };

    const existingRecords = JSON.parse(
      localStorage.getItem("danieltech-records") ?? "[]",
    );

    localStorage.setItem(
      "danieltech-records",
      JSON.stringify([record, ...existingRecords]),
    );

    window.setTimeout(() => {
      setIsSaving(false);
      setMessage(`Registo ${record.id} guardado com sucesso.`);
      event.currentTarget.reset();
    }, 500);
  }

  return (
    <main className="min-h-screen bg-[#07111f] text-slate-100">
      <header className="border-b border-white/10 bg-[#091729]/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="group">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-400">
              DanielTech AI
            </p>
            <p className="mt-1 text-sm text-slate-400 group-hover:text-slate-200">
              Gestão inteligente e sustentável
            </p>
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
          >
            ← Voltar ao painel
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <p className="text-sm font-medium text-emerald-400">
          Registo operacional
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          Novo registo de resíduo
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Registe uma ocorrência para criar rastreabilidade e apoiar a gestão
          operacional.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium">Categoria *</span>
              <select
                name="category"
                required
                defaultValue=""
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
              >
                <option value="" disabled>
                  Selecione uma categoria
                </option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium">Localização *</span>
              <select
                name="location"
                required
                defaultValue=""
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
              >
                <option value="" disabled>
                  Selecione uma unidade
                </option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium">Quantidade *</span>
              <input
                name="quantity"
                type="number"
                min="0.01"
                step="0.01"
                required
                placeholder="Ex.: 125"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none focus:border-emerald-400"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Unidade *</span>
              <select
                name="unit"
                required
                defaultValue="kg"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
              >
                <option value="kg">Quilogramas (kg)</option>
                <option value="t">Toneladas (t)</option>
                <option value="l">Litros (L)</option>
                <option value="un">Unidades</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium">Data *</span>
              <input
                name="date"
                type="date"
                required
                defaultValue={new Date().toISOString().slice(0, 10)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Destino previsto *</span>
              <select
                name="destination"
                required
                defaultValue="A validar"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
              >
                {destinations.map((destination) => (
                  <option key={destination} value={destination}>
                    {destination}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-6 block">
            <span className="text-sm font-medium">Descrição *</span>
            <textarea
              name="description"
              required
              minLength={10}
              rows={5}
              placeholder="Descreva o material, a origem e outras informações relevantes."
              className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#0b1b2f] px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none focus:border-emerald-400"
            />
          </label>

          {message && (
            <div className="mt-6 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
              {message}
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/"
              className="rounded-lg border border-white/10 px-5 py-3 text-center font-semibold text-slate-200 hover:border-slate-500"
            >
              Cancelar
            </Link>

            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300 disabled:opacity-60"
            >
              {isSaving ? "A guardar..." : "Guardar registo"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}