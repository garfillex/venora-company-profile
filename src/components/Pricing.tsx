"use client";

import { useState } from "react";
import { cx, rp } from "@/lib/format";
import { SectionHead } from "./SectionHead";
import { WA, external } from "@/lib/contact";

type Plan = {
  id: string;
  name: string;
  monthly: number | null; // null = harga disepakati (Enterprise)
  forWho: string;
  cap: [string, string][];
  pick?: boolean;
};

const MODULES = [
  "Jadwal & booking online",
  "Kasir, open bill, patungan",
  "QRIS kode unik",
  "Tutup shift & kas keluar",
  "Member rutin",
  "Notifikasi WhatsApp",
  "Laporan & riwayat aktivitas",
];

const PLANS: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    monthly: 299_000,
    forWho: "Venue kecil, satu kasir per shift.",
    cap: [
      ["Venue", "1"],
      ["Lapangan / meja", "4"],
      ["Tablet kasir", "2"],
      ["Akun staf", "5"],
      ["Riwayat", "12 bln"],
    ],
  },
  {
    id: "medium",
    name: "Medium",
    monthly: 599_000,
    forWho: "Venue ramai atau dua lokasi.",
    pick: true,
    cap: [
      ["Venue", "2"],
      ["Lapangan / meja", "10"],
      ["Tablet kasir", "5"],
      ["Akun staf", "15"],
      ["Riwayat", "24 bln"],
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    forWho: "Sport center dan grup venue. Semua bisa diatur.",
    cap: [
      ["Venue", "Bebas"],
      ["Lapangan / meja", "Bebas"],
      ["Tablet kasir", "Bebas"],
      ["Akun staf", "Bebas"],
      ["Riwayat", "Bebas"],
      ["Integrasi & laporan khusus", "Bisa"],
    ],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="harga" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            index="04"
            label="Harga"
            title="Semua fitur sudah termasuk. Yang berbeda hanya kapasitas."
            sub="Tidak ada biaya pasang, biaya per modul, atau kontrak. Naik dan turun paket kapan saja."
          />

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div role="radiogroup" aria-label="Periode tagihan" className="inline-flex rounded-md border border-line bg-mist p-1">
              {[
                { v: false, l: "Bulanan" },
                { v: true, l: "Tahunan" },
              ].map((o) => (
                <button
                  key={o.l}
                  role="radio"
                  aria-checked={yearly === o.v}
                  onClick={() => setYearly(o.v)}
                  className={cx(
                    "rounded px-4 py-1.5 text-sm font-semibold transition-colors duration-200",
                    yearly === o.v ? "bg-navy text-white" : "text-stone hover:text-navy",
                  )}
                >
                  {o.l}
                </button>
              ))}
            </div>
            <p className="num text-xs text-stone">
              Tahunan: bayar 10 bulan, pakai 12. <span className={cx("rounded px-1.5 py-0.5 font-semibold", yearly ? "bg-lime text-lime-ink" : "bg-mist text-stone")}>Hemat 2 bulan</span>
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Receipt key={p.id} plan={p} yearly={yearly} no={i + 1} />
          ))}
        </div>

        <p className="mt-6 text-sm text-stone">
          Enterprise dihitung dari kebutuhan Anda: jumlah venue, lapangan, perangkat, dan integrasi.
        </p>
      </div>
    </section>
  );
}

function Receipt({ plan, yearly, no }: { plan: Plan; yearly: boolean; no: number }) {
  const custom = plan.monthly === null;
  const monthly = plan.monthly ?? 0;
  const total = yearly ? monthly * 10 : monthly;
  const perMonth = yearly ? Math.round((monthly * 10) / 12) : monthly;

  return (
    <div className="relative">
      {plan.pick && (
        <span className="num absolute -top-2.5 right-4 z-10 rounded bg-lime px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-lime-ink">
          Paling banyak dipilih
        </span>
      )}
      <article
        className={cx(
          "flex h-full flex-col border bg-white px-5 pb-8 pt-6",
          plan.pick ? "border-2 border-accent" : "border-line",
        )}
        style={{
          // tepi bawah bergerigi seperti kertas struk
          WebkitMaskImage:
            "linear-gradient(#000 0 0) top/100% calc(100% - 8px) no-repeat, radial-gradient(circle at 6px 0, transparent 5px, #000 5.5px) bottom/12px 8px repeat-x",
          maskImage:
            "linear-gradient(#000 0 0) top/100% calc(100% - 8px) no-repeat, radial-gradient(circle at 6px 0, transparent 5px, #000 5.5px) bottom/12px 8px repeat-x",
        }}
      >
        <header className="text-center">
          <p className="num text-[10px] uppercase tracking-[0.2em] text-stone">Venora · Paket</p>
          <h3 className="mt-1 text-xl font-extrabold text-ink">{plan.name}</h3>
          <p className="mt-1 text-xs text-stone">{plan.forWho}</p>
          <p className="num mt-2 text-[10px] text-muted">
            NO. {String(no).padStart(4, "0")} · {custom ? "SESUAI KONTRAK" : yearly ? "12 BULAN" : "1 BULAN"}
          </p>
        </header>

        <div className="my-4 border-t border-dashed border-muted/60" />

        <ul className="num space-y-1 text-[11.5px]">
          {MODULES.map((m) => (
            <li key={m} className="flex justify-between gap-2">
              <span className="truncate text-stone">{m}</span>
              <span className="shrink-0 font-semibold text-ok">Rp0</span>
            </li>
          ))}
        </ul>

        <div className="my-4 border-t border-dashed border-muted/60" />

        <p className="num text-[10px] uppercase tracking-[0.15em] text-stone">Kapasitas</p>
        <ul className="num mt-2 space-y-1 text-[11.5px]">
          {plan.cap.map(([k, v]) => (
            <li key={k} className="flex justify-between gap-2">
              <span className="text-stone">{k}</span>
              <span className="font-semibold text-ink">{v}</span>
            </li>
          ))}
        </ul>

        <div className="my-4 border-t border-dashed border-muted/60" />

        <div className="num flex items-baseline justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink">Total</span>
          <span className="text-2xl font-bold text-navy">{custom ? "Custom" : rp(total)}</span>
        </div>
        <p className="num mt-1 text-right text-[11px] text-stone">
          {custom ? "harga sesuai kebutuhan" : yearly ? `/tahun · setara ${rp(perMonth)}/bln` : "/bulan"}
        </p>

        <a
          href={WA.plan(plan.name)}
          {...external}
          className={cx(
            "mt-6 block rounded-md py-2.5 text-center text-sm font-semibold transition-colors duration-200",
            plan.pick ? "bg-accent text-white hover:bg-accent-ink" : "border border-accent text-accent hover:bg-accent hover:text-white",
          )}
        >
          {custom ? "Hubungi tim kami" : `Pilih ${plan.name}`}
        </a>
        <p className="num mt-3 text-center text-[10px] text-muted">*** TERIMA KASIH ***</p>
      </article>
    </div>
  );
}
