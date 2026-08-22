"use client";

import { useEffect, useState } from "react";

const recentRecords = [
  {
    id: "DR-2026-00124",
    category: "Materiais recicláveis",
    location: "Unidade Norte",
    quantity: "184 kg",
    status: "A aguardar recolha",
    statusColor: "text-amber-300 bg-amber-400/10",
  },
  {
    id: "DR-2026-00123",
    category: "Resíduos orgânicos",
    location: "Unidade Centro",
    quantity: "96 kg",
    status: "Validado",
    statusColor: "text-emerald-300 bg-emerald-400/10",
  },
  {
    id: "DR-2026-00122",
    category: "Embalagens",
    location: "Unidade Sul",
    quantity: "72 kg",
    status: "Registado",
    statusColor: "text-sky-300 bg-sky-400/10",
  },
];

type SavedRecord = {
  id: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  status: string;
  createdAt: string;
};

export default function Home() {
  const [savedRecords, setSavedRecords] = useState<SavedRecord[]>([]);

  useEffect(() => {
    const records = JSON.parse(
      localStorage.getItem("danieltech-records") ?? "[]",
    );

    setSavedRecords(records);
  }, []);

  const allRecords = [
    ...savedRecords.map((record) => ({
      ...record,
      quantity: `${record.quantity} ${record.unit}`,
      statusColor: "text-sky-300 bg-sky-400/10",
    })),
    ...recentRecords,
  ];

  const indicators = [
    {
      label: "Registos monitorizados",
      value: String(1248 + savedRecords.length),
      change: savedRecords.length > 0 ? `+${savedRecords.length}` : "+12,4%",
    },
    { label: "Taxa de valorização", value: "78,6%", change: "+8,2%" },
    { label: "Unidades acompanhadas", value: "18", change: "+3" },
    { label: "Alertas pendentes", value: "07", change: "-18,1%" },
  ];

  return (
    <main className="min-h-screen bg-[#07111f] text-slate-100">
      <header className="border-b border-white/10 bg-[#091729]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-400">
              DanielTech AI
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Gestão inteligente e sustentável
            </p>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a className="text-emerald-300" href="/">
              Painel
            </a>
            <a className="hover:text-white" href="/records/new">
              Registos
            </a>
            <a className="hover:text-white" href="#relatorios">
              Relatórios
            </a>
            <a className="hover:text-white" href="#definicoes">
              Definições
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">Diego Daniel</p>
              <p className="text-xs text-slate-400">Administrador</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 font-bold text-slate-950">
              DD
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-emerald-400">
              Visão geral operacional
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              Bom dia, Diego.
            </h1>

            <p className="mt-3 max-w-2xl text-slate-400">
              Acompanhe os indicadores de resíduos, valide recomendações de IA
              e identifique oportunidades de melhoria contínua.
            </p>
          </div>

          <a
            href="/records/new"
            className="rounded-lg bg-emerald-400 px-5 py-3 text-center font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            + Novo registo
          </a>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {indicators.map((indicator) => (
            <div
              key={indicator.label}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
            >
              <p className="text-sm text-slate-400">{indicator.label}</p>

              <div className="mt-4 flex items-end justify-between gap-3">
                <p className="text-3xl font-bold">{indicator.value}</p>

                <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-300">
                  {indicator.change}
                </span>
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-emerald-400" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Evolução mensal</h2>

                <p className="mt-1 text-sm text-slate-400">
                  Volume registado e valorizado nos últimos seis meses
                </p>
              </div>

              <select className="rounded-lg border border-white/10 bg-[#0b1b2f] px-3 py-2 text-sm text-slate-300">
                <option>Últimos 6 meses</option>
                <option>Este ano</option>
              </select>
            </div>

            <div className="mt-8 flex h-56 items-end gap-4 border-b border-l border-white/10 px-4 pb-0 pt-4">
              {[38, 52, 45, 68, 76, 88].map((height, index) => (
                <div
                  key={index}
                  className="group flex h-full flex-1 items-end"
                >
                  <div
                    style={{ height: `${height}%` }}
                    className="w-full rounded-t-lg bg-emerald-400/70 transition group-hover:bg-emerald-300"
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between pl-4 text-xs text-slate-500">
              <span>Jan</span>
              <span>Fev</span>
              <span>Mar</span>
              <span>Abr</span>
              <span>Mai</span>
              <span>Jun</span>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-lg font-semibold">
              Distribuição por categoria
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Participação no volume total
            </p>

            <div className="mx-auto mt-8 flex h-40 w-40 items-center justify-center rounded-full bg-[conic-gradient(#34d399_0_46%,#38bdf8_46%_74%,#fbbf24_74%_89%,#a78bfa_89%_100%)]">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#0b1b2f] text-center">
                <div>
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-xs text-slate-400">total</p>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Recicláveis</span>
                <span className="text-emerald-300">46%</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Orgânicos</span>
                <span className="text-sky-300">28%</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Embalagens</span>
                <span className="text-amber-300">15%</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Outros</span>
                <span className="text-violet-300">11%</span>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">Registos recentes</h2>

              <p className="mt-1 text-sm text-slate-400">
                Últimas movimentações na plataforma
              </p>
            </div>

            <a
              href="/records/new"
              className="text-sm font-semibold text-emerald-300 hover:text-emerald-200"
            >
              Criar registo →
            </a>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="pb-3 font-medium">Identificador</th>
                  <th className="pb-3 font-medium">Categoria</th>
                  <th className="pb-3 font-medium">Local</th>
                  <th className="pb-3 font-medium">Quantidade</th>
                  <th className="pb-3 font-medium">Estado</th>
                </tr>
              </thead>

              <tbody>
                {allRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="py-4 font-medium text-slate-200">
                      {record.id}
                    </td>

                    <td className="py-4 text-slate-300">
                      {record.category}
                    </td>

                    <td className="py-4 text-slate-400">
                      {record.location}
                    </td>

                    <td className="py-4 text-slate-300">
                      {record.quantity}
                    </td>

                    <td className="py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${record.statusColor}`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-slate-500">
        DanielTech AI · Plataforma demonstrativa de gestão inteligente e
        sustentável
      </footer>
    </main>
  );
}