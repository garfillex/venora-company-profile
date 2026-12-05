"use client";

import { useState } from "react";
import { Check, Minus, Plus, QrCode, TriangleAlert } from "lucide-react";
import { cx, rp } from "@/lib/format";
import { SectionHead } from "./SectionHead";

export function Features() {
  return (
    <section id="fitur" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          index="02"
          label="Fitur"
          title="Dibuat dari kejadian nyata di meja kasir."
          sub="Tiga pekerjaan yang paling banyak makan waktu pengelola venue. Coba sendiri di contoh di bawah."
        />

        <div className="mt-14 space-y-20 sm:space-y-28">
          <Block
            tag="Tutup shift"
            title="Tidak perlu lagi rekap manual tengah malam."
            points={[
              "Kas seharusnya dihitung otomatis dari kas awal, tunai masuk, void, dan kas keluar.",
              "Kasir cukup isi uang fisik di laci. Selisih langsung terlihat.",
              "Selisih wajib diberi alasan dan masuk laporan pemilik.",
            ]}
            ui={<ShiftCloser />}
          />
          <Block
            reverse
            tag="Booking online"
            title="Pemain pesan sendiri. Admin tidak perlu jaga WhatsApp."
            points={[
              "Satu link untuk semua lapangan: venora.id/nama-venue.",
              "Harga jam prime dan akhir pekan terpasang otomatis.",
              "DP lewat QRIS dengan kode unik, langsung cocok dengan booking.",
            ]}
            ui={<BookingPicker />}
          />
          <Block
            tag="Open bill"
            title="Sewa lapangan, raket, dan minuman dalam satu tagihan."
            points={[
              "Tagihan terbuka per lapangan, ditambah selama main.",
              "Alat sewa yang belum kembali menahan tagihan agar tidak ditutup.",
              "Patungan per orang tanpa hitung di kalkulator.",
            ]}
            ui={<OpenBill />}
          />
        </div>
      </div>
    </section>
  );
}

function Block({
  tag,
  title,
  points,
  ui,
  reverse,
}: {
  tag: string;
  title: string;
  points: string[];
  ui: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={cx("lg:col-span-5", reverse && "lg:order-2")}>
        <p className="num inline-block rounded-full bg-lime px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-lime-ink">{tag}</p>
        <h3 className="mt-3 text-2xl font-bold leading-tight text-ink sm:text-[32px]">{title}</h3>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {points.map((p) => (
            <li key={p} className="flex gap-3 py-3 text-[15px] leading-relaxed text-stone">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <Check size={12} strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={cx("lg:col-span-7", reverse && "lg:order-1")}>
        <div className="rounded-xl bg-accent-soft p-3 shadow-[inset_0_0_0_1px_rgba(37,99,235,.12)] sm:p-6">{ui}</div>
      </div>
    </div>
  );
}

/* ---------- 1. Tutup shift ---------- */

const SHIFT = { open: 500_000, cash: 1_185_000, voided: 35_000, out: 0, qris: 3_210_482 };
const EXPECTED = SHIFT.open + SHIFT.cash - SHIFT.voided - SHIFT.out;
const REASONS = ["Salah kembalian", "Uang palsu", "Belum dicatat", "Lainnya"];

function ShiftCloser() {
  const [counted, setCounted] = useState("1640000");
  const [reason, setReason] = useState<string | null>(null);
  const [closed, setClosed] = useState(false);

  const value = Number(counted.replace(/\D/g, "")) || 0;
  const diff = value - EXPECTED;
  const needsReason = diff !== 0;
  const canClose = !needsReason || reason !== null;

  return (
    <div className="rounded-lg border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-sm font-bold text-ink">Tutup shift</p>
          <p className="num text-[11px] text-stone">Rina Saputri · Sab 08:00–19:30</p>
        </div>
        <span className="num rounded bg-mist px-2 py-0.5 text-[11px] text-stone">Tablet Kasir 1</span>
      </div>

      <dl className="space-y-1.5 px-4 py-4 text-sm">
        <Line k="Kas awal" v={rp(SHIFT.open)} />
        <Line k="Tunai masuk" v={`+ ${rp(SHIFT.cash)}`} />
        <Line k="Void" v={`− ${rp(SHIFT.voided)}`} />
        <Line k="Kas keluar" v={`− ${rp(SHIFT.out)}`} />
        <div className="border-t border-dashed border-line pt-2">
          <Line k="Kas seharusnya" v={rp(EXPECTED)} strong />
        </div>
        <Line k="QRIS (tidak di laci)" v={rp(SHIFT.qris)} muted />
      </dl>

      <div className="border-t border-line px-4 py-4">
        <label htmlFor="kas-fisik" className="text-xs font-semibold text-ink">
          Uang fisik di laci
        </label>
        <div className="mt-1.5 flex items-center rounded-md border border-line focus-within:border-ink">
          <span className="num pl-3 text-sm text-stone">Rp</span>
          <input
            id="kas-fisik"
            inputMode="numeric"
            value={value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : ""}
            onChange={(e) => {
              setCounted(e.target.value);
              setClosed(false);
            }}
            className="num w-full bg-transparent px-2 py-2.5 text-base font-semibold text-ink outline-none"
          />
        </div>

        <div
          className={cx(
            "mt-3 flex items-center justify-between rounded-md px-3 py-2 text-sm",
            diff === 0 ? "bg-[#DCFCE7] text-ok" : "bg-[#FEF3C7] text-warn",
          )}
        >
          <span className="flex items-center gap-1.5">
            {diff === 0 ? <Check size={14} /> : <TriangleAlert size={14} />}
            {diff === 0 ? "Kas cocok" : diff < 0 ? "Kurang" : "Lebih"}
          </span>
          <span className="num font-semibold">{diff === 0 ? "Rp0" : rp(diff)}</span>
        </div>

        {needsReason && (
          <div className="mt-3">
            <p className="text-xs text-stone">Alasan selisih (wajib)</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {REASONS.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setReason(r);
                    setClosed(false);
                  }}
                  className={cx(
                    "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-200",
                    reason === r ? "border-navy bg-navy text-white" : "border-line text-stone hover:border-navy",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          disabled={!canClose}
          onClick={() => setClosed(true)}
          className={cx(
            "mt-4 w-full rounded-md py-2.5 text-sm font-semibold transition-colors duration-200",
            canClose ? "bg-accent text-white hover:bg-accent-ink" : "cursor-not-allowed bg-mist text-muted",
          )}
        >
          {closed ? "Shift ditutup · laporan terkirim ke pemilik" : "Tutup shift"}
        </button>
      </div>
    </div>
  );
}

/* ---------- 2. Booking online ---------- */

const TIMES = [
  { h: 7, prime: false, taken: false },
  { h: 9, prime: false, taken: true },
  { h: 11, prime: false, taken: false },
  { h: 16, prime: true, taken: false },
  { h: 18, prime: true, taken: true },
  { h: 19, prime: true, taken: false },
  { h: 21, prime: true, taken: false },
];
const PRICE = { normal: 250_000, prime: 350_000 };
const UNIQUE = 482;

function BookingPicker() {
  const [hour, setHour] = useState(19);
  const [dur, setDur] = useState(2);
  const t = TIMES.find((x) => x.h === hour)!;
  const rate = t.prime ? PRICE.prime : PRICE.normal;
  const total = rate * dur;
  const dp = total / 2;

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_200px]">
      <div className="rounded-lg border border-line bg-white p-4">
        <p className="num text-[11px] text-stone">venora.id/padel-kemang</p>
        <p className="mt-1 text-sm font-bold text-ink">Lap 2 · Indoor · Minggu, 22 Nov</p>

        <p className="mt-4 text-xs font-semibold text-ink">Jam mulai</p>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {TIMES.map((x) => (
            <button
              key={x.h}
              disabled={x.taken}
              onClick={() => setHour(x.h)}
              className={cx(
                "num rounded-md border py-2 text-xs font-semibold transition-colors duration-200",
                x.taken && "cursor-not-allowed border-line bg-mist text-muted line-through",
                !x.taken && hour === x.h && "border-accent bg-accent text-white",
                !x.taken && hour !== x.h && "border-line text-ink hover:border-ink",
              )}
            >
              {String(x.h).padStart(2, "0")}:00
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs font-semibold text-ink">Durasi</p>
          <Stepper value={dur} min={1} max={3} onChange={setDur} suffix=" jam" />
        </div>

        <p className="mt-4 text-[11px] text-stone">
          {t.prime ? "Jam prime" : "Jam biasa"} · <span className="num">{rp(rate)}</span>/jam
        </p>
      </div>

      <div className="flex flex-col rounded-lg border border-line bg-white p-4">
        <p className="text-xs font-semibold text-ink">Ringkasan</p>
        <dl className="mt-3 space-y-1.5 text-xs">
          <Line k="Sewa" v={rp(total)} />
          <Line k="DP 50%" v={rp(dp)} />
          <Line k="Kode unik" v={`+${UNIQUE}`} muted />
        </dl>
        <div className="mt-3 border-t border-dashed border-line pt-3">
          <p className="text-[11px] text-stone">Bayar sekarang</p>
          <p className="num text-xl font-semibold text-accent">{rp(dp + UNIQUE)}</p>
        </div>
        <div className="mt-auto pt-4">
          <div className="flex items-center gap-2 rounded-md bg-lime px-2.5 py-2 text-[11px] font-medium text-lime-ink">
            <QrCode size={14} className="shrink-0" />
            Slot ditahan 15 menit sampai QRIS dibayar.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Open bill ---------- */

function OpenBill() {
  const [people, setPeople] = useState(4);
  const [returned, setReturned] = useState(false);
  const items = [
    { name: "Sewa Lap 2 · 2 jam", qty: 1, price: 600_000 },
    { name: "Sewa raket", qty: 2, price: 40_000 },
    { name: "Bola padel (tabung)", qty: 1, price: 85_000 },
    { name: "Air mineral 600 ml", qty: 4, price: 8_000 },
  ];
  const total = items.reduce((a, i) => a + i.qty * i.price, 0);
  const per = Math.ceil(total / people / 500) * 500;

  return (
    <div className="mx-auto max-w-md rounded-lg border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-sm font-bold text-ink">Tagihan · Lap 2</p>
          <p className="num text-[11px] text-stone">BIL-0418 · dibuka 09:02</p>
        </div>
        <span className="rounded border border-dashed border-accent bg-accent-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-ink">
          Terbuka
        </span>
      </div>
      <ul className="divide-y divide-dashed divide-line px-4">
        {items.map((i) => (
          <li key={i.name} className="flex items-baseline justify-between gap-2 py-2.5 text-sm">
            <span className="text-ink">
              {i.name}
              {i.qty > 1 && <span className="num text-stone"> ×{i.qty}</span>}
            </span>
            <span className="num text-ink">{rp(i.qty * i.price)}</span>
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-4 py-3">
        <Line k="Total" v={rp(total)} strong />
      </div>

      <div className="space-y-3 border-t border-line px-4 py-4">
        <label className="flex cursor-pointer items-center justify-between gap-3 text-sm">
          <span className="text-ink">
            Raket ×2 sudah dikembalikan
            {!returned && <span className="block text-[11px] text-stone">Tagihan tertahan sampai alat kembali</span>}
          </span>
          <input
            type="checkbox"
            checked={returned}
            onChange={(e) => setReturned(e.target.checked)}
            className="h-4 w-4 accent-[#2563EB]"
          />
        </label>
        <div className="flex items-center justify-between">
          <span className="text-sm text-ink">Bayar patungan</span>
          <Stepper value={people} min={1} max={8} onChange={setPeople} suffix=" orang" />
        </div>
        <div className="flex items-baseline justify-between rounded-md bg-navy px-3 py-2">
          <span className="text-xs text-navy-muted">Per orang (dibulatkan Rp500)</span>
          <span className="num text-base font-semibold text-lime">{rp(per)}</span>
        </div>
        <button
          disabled={!returned}
          className={cx(
            "w-full rounded-md py-2.5 text-sm font-semibold transition-colors duration-200",
            returned ? "bg-accent text-white hover:bg-accent-ink" : "cursor-not-allowed bg-mist text-muted",
          )}
        >
          {returned ? `Checkout ${people} pembayaran` : "Menunggu alat sewa kembali"}
        </button>
      </div>
    </div>
  );
}

/* ---------- shared ---------- */

function Line({ k, v, strong, muted }: { k: string; v: string; strong?: boolean; muted?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className={cx(muted ? "text-muted" : "text-stone", strong && "font-semibold text-ink")}>{k}</dt>
      <dd className={cx("num", strong ? "font-semibold text-ink" : muted ? "text-muted" : "text-ink")}>{v}</dd>
    </div>
  );
}

function Stepper({
  value,
  min,
  max,
  onChange,
  suffix,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  suffix: string;
}) {
  return (
    <div className="flex items-center rounded-md border border-line">
      <button
        aria-label="Kurangi"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="p-1.5 text-ink disabled:text-muted"
      >
        <Minus size={14} />
      </button>
      <span className="num min-w-[72px] text-center text-xs font-semibold text-ink">
        {value}
        {suffix}
      </span>
      <button
        aria-label="Tambah"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="p-1.5 text-ink disabled:text-muted"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
