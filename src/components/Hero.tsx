"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleDot, QrCode, Wallet } from "lucide-react";
import { cx, rp } from "@/lib/format";

type Status = "lunas" | "dp" | "verifikasi" | "member" | "blokir";

type Slot = {
  court: number;
  start: number; // jam, 15–22
  dur: number;
  status: Status;
  name: string;
  code: string;
  total: number;
  paid: number;
  via: string;
};

type Venue = {
  id: string;
  tab: string;
  name: string;
  slug: string;
  courts: string[];
  metrics: { booking: number; revenue: number; occupancy: number; pending: number };
  slots: Slot[];
  feed: { time: string; text: string; amount?: number }[];
};

const HOURS = [15, 16, 17, 18, 19, 20, 21, 22];

const VENUES: Venue[] = [
  {
    id: "padel",
    tab: "Padel",
    name: "Padel Kemang",
    slug: "padel-kemang",
    courts: ["Lap 1", "Lap 2", "Lap 3"],
    metrics: { booking: 23, revenue: 8_410_482, occupancy: 81, pending: 2 },
    slots: [
      { court: 0, start: 15, dur: 2, status: "lunas", name: "Raka Pratama", code: "BK-2M7Q1C", total: 600_000, paid: 600_000, via: "QRIS" },
      { court: 0, start: 17, dur: 2, status: "dp", name: "Nadia Putri", code: "BK-7F2K9Q", total: 600_000, paid: 300_482, via: "QRIS · DP 50%" },
      { court: 0, start: 19, dur: 2, status: "member", name: "Komunitas Padel Kemang", code: "MB-0012", total: 600_000, paid: 600_000, via: "Tagihan member" },
      { court: 1, start: 16, dur: 2, status: "verifikasi", name: "Dimas Ardi", code: "BK-9K4D2P", total: 600_000, paid: 600_317, via: "Transfer · cek mutasi" },
      { court: 1, start: 19, dur: 3, status: "lunas", name: "Laras & tim", code: "BK-4T8N3L", total: 900_000, paid: 900_000, via: "Tunai" },
      { court: 2, start: 15, dur: 1, status: "blokir", name: "Perawatan lampu", code: "BLK-21", total: 0, paid: 0, via: "Ditutup pengelola" },
      { court: 2, start: 18, dur: 2, status: "dp", name: "Budi Santoso", code: "BK-3H8D2A", total: 600_000, paid: 300_000, via: "QRIS · DP 50%" },
      { court: 2, start: 21, dur: 2, status: "lunas", name: "Andre W.", code: "BK-1C6V8R", total: 600_000, paid: 600_000, via: "QRIS" },
    ],
    feed: [
      { time: "18:42", text: "QRIS masuk · BK-3H8D2A", amount: 300_000 },
      { time: "18:37", text: "Sewa raket ×2 · Open bill Lap 1", amount: 80_000 },
      { time: "18:20", text: "Rina buka laci kas · shift sore" },
    ],
  },
  {
    id: "futsal",
    tab: "Futsal",
    name: "Futsal Cempaka",
    slug: "futsal-cempaka",
    courts: ["Vinyl A", "Vinyl B", "Rumput"],
    metrics: { booking: 31, revenue: 5_270_000, occupancy: 88, pending: 4 },
    slots: [
      { court: 0, start: 15, dur: 1, status: "lunas", name: "SMAN 70 XII-IPS", code: "BK-8Q2W5E", total: 170_000, paid: 170_000, via: "Tunai" },
      { court: 0, start: 16, dur: 2, status: "verifikasi", name: "FC Gang Mawar", code: "BK-5R1T7Y", total: 340_000, paid: 340_212, via: "QRIS · kode unik 212" },
      { court: 0, start: 19, dur: 3, status: "member", name: "Liga Kantor Selasa", code: "MB-0031", total: 600_000, paid: 600_000, via: "Tagihan member" },
      { court: 1, start: 17, dur: 2, status: "dp", name: "Yusuf H.", code: "BK-6U3I9O", total: 400_000, paid: 200_000, via: "QRIS · DP 50%" },
      { court: 1, start: 20, dur: 2, status: "lunas", name: "Bengkel Jaya FC", code: "BK-2P4A6S", total: 400_000, paid: 400_000, via: "QRIS" },
      { court: 2, start: 15, dur: 2, status: "dp", name: "Akbar R.", code: "BK-7D9F1G", total: 400_000, paid: 200_000, via: "Transfer · DP" },
      { court: 2, start: 18, dur: 1, status: "blokir", name: "Jadwal marketplace", code: "BLK-07", total: 0, paid: 0, via: "Dipesan di aplikasi lain" },
      { court: 2, start: 19, dur: 4, status: "lunas", name: "Turnamen RT 04", code: "BK-3H5J7K", total: 800_000, paid: 800_000, via: "Tunai" },
    ],
    feed: [
      { time: "18:51", text: "QRIS perlu dicek · BK-5R1T7Y", amount: 340_212 },
      { time: "18:44", text: "Air mineral ×12 · Jual langsung", amount: 60_000 },
      { time: "18:30", text: "Pindah jadwal Vinyl B → Rumput" },
    ],
  },
  {
    id: "badminton",
    tab: "Badminton",
    name: "GOR Rajawali",
    slug: "gor-rajawali",
    courts: ["Lap 1", "Lap 2", "Lap 3", "Lap 4"],
    metrics: { booking: 42, revenue: 3_640_000, occupancy: 74, pending: 1 },
    slots: [
      { court: 0, start: 16, dur: 2, status: "member", name: "PB Rajawali Muda", code: "MB-0004", total: 140_000, paid: 140_000, via: "Tagihan member" },
      { court: 0, start: 19, dur: 2, status: "lunas", name: "Hendra S.", code: "BK-9L2Z4X", total: 140_000, paid: 140_000, via: "QRIS" },
      { court: 1, start: 15, dur: 3, status: "lunas", name: "Klub Ibu-Ibu Cluster", code: "BK-5C8V1B", total: 210_000, paid: 210_000, via: "Tunai" },
      { court: 1, start: 19, dur: 2, status: "verifikasi", name: "Tio & Dani", code: "BK-4N6M8Q", total: 140_000, paid: 140_118, via: "QRIS · kode unik 118" },
      { court: 2, start: 17, dur: 2, status: "dp", name: "Karyawan PT Sinar", code: "BK-1W3E5R", total: 140_000, paid: 70_000, via: "QRIS · DP 50%" },
      { court: 2, start: 20, dur: 2, status: "member", name: "Komunitas Smash Jumat", code: "MB-0019", total: 140_000, paid: 140_000, via: "Tagihan member" },
      { court: 3, start: 15, dur: 2, status: "blokir", name: "Ganti karpet", code: "BLK-11", total: 0, paid: 0, via: "Ditutup pengelola" },
      { court: 3, start: 18, dur: 3, status: "lunas", name: "Rizky A.", code: "BK-7T9Y2U", total: 210_000, paid: 210_000, via: "Tunai" },
    ],
    feed: [
      { time: "18:48", text: "Shuttlecock 1 slop · Open bill Lap 3", amount: 95_000 },
      { time: "18:33", text: "Check-in QR · BK-1W3E5R" },
      { time: "18:10", text: "QRIS masuk · BK-7T9Y2U", amount: 210_000 },
    ],
  },
  {
    id: "billiard",
    tab: "Billiard",
    name: "Cue Club Senopati",
    slug: "cueclub-senopati",
    courts: ["Meja 1", "Meja 2", "Meja 3", "Meja VIP"],
    metrics: { booking: 37, revenue: 4_860_000, occupancy: 86, pending: 1 },
    slots: [
      { court: 0, start: 15, dur: 2, status: "lunas", name: "Main bebas · Arif", code: "BK-6B2D8F", total: 140_000, paid: 140_000, via: "Argo meja · tunai" },
      { court: 0, start: 18, dur: 3, status: "member", name: "Liga Billiard Kamis", code: "MB-0027", total: 210_000, paid: 210_000, via: "Tagihan member" },
      { court: 1, start: 16, dur: 2, status: "verifikasi", name: "Rendy & Gilang", code: "BK-3K9M1N", total: 140_000, paid: 140_381, via: "QRIS · kode unik 381" },
      { court: 1, start: 19, dur: 4, status: "lunas", name: "Main bebas · Meja 2", code: "BK-8R4T6W", total: 280_000, paid: 280_000, via: "Argo meja · QRIS" },
      { court: 2, start: 15, dur: 1, status: "blokir", name: "Ganti kain meja", code: "BLK-14", total: 0, paid: 0, via: "Ditutup pengelola" },
      { court: 2, start: 17, dur: 2, status: "dp", name: "Latihan 8-ball", code: "BK-5V7X9Z", total: 140_000, paid: 70_000, via: "QRIS · DP 50%" },
      { court: 2, start: 20, dur: 2, status: "lunas", name: "Yoga P.", code: "BK-2C4E6G", total: 140_000, paid: 140_000, via: "QRIS" },
      { court: 3, start: 18, dur: 3, status: "dp", name: "Ulang tahun Kevin", code: "BK-9H1J3L", total: 450_000, paid: 225_000, via: "Transfer · DP 50%" },
      { court: 3, start: 21, dur: 2, status: "lunas", name: "Hadi S.", code: "BK-4P6R8T", total: 300_000, paid: 300_000, via: "QRIS" },
    ],
    feed: [
      { time: "18:52", text: "Kopi susu ×3 · Open bill Meja 2", amount: 66_000 },
      { time: "18:40", text: "Argo Meja 1 dihentikan · 2 jam", amount: 140_000 },
      { time: "18:15", text: "Tamu pindah Meja 3 → Meja VIP" },
    ],
  },
  {
    id: "minisoccer",
    tab: "Mini Soccer",
    name: "Mini Soccer Sentul",
    slug: "minisoccer-sentul",
    courts: ["Lap Utara", "Lap Selatan"],
    metrics: { booking: 9, revenue: 7_200_000, occupancy: 69, pending: 1 },
    slots: [
      { court: 0, start: 15, dur: 2, status: "lunas", name: "Alumni SMP 3 Bogor", code: "BK-2B4N6M", total: 1_200_000, paid: 1_200_000, via: "QRIS" },
      { court: 0, start: 17, dur: 2, status: "dp", name: "Garuda Sentul FC", code: "BK-8H1J3K", total: 1_200_000, paid: 600_000, via: "Transfer · DP 50%" },
      { court: 0, start: 20, dur: 2, status: "member", name: "Liga Komunitas Sabtu", code: "MB-0002", total: 1_200_000, paid: 1_200_000, via: "Tagihan member" },
      { court: 1, start: 16, dur: 2, status: "verifikasi", name: "Bank Mandiri Bogor", code: "BK-5L7P9O", total: 1_200_000, paid: 1_200_431, via: "QRIS · kode unik 431" },
      { court: 1, start: 19, dur: 2, status: "lunas", name: "Ferdi & kawan", code: "BK-3I5U7Y", total: 1_200_000, paid: 1_200_000, via: "Tunai" },
      { court: 1, start: 21, dur: 2, status: "blokir", name: "Penyiraman rumput", code: "BLK-03", total: 0, paid: 0, via: "Ditutup pengelola" },
    ],
    feed: [
      { time: "18:55", text: "Sewa rompi ×14 · Open bill Utara", amount: 70_000 },
      { time: "18:26", text: "DP masuk · BK-8H1J3K", amount: 600_000 },
      { time: "17:58", text: "Dedi tutup shift · selisih Rp0" },
    ],
  },
];

const STATUS: Record<Status, { label: string; block: string; dot: string }> = {
  lunas: { label: "Lunas", block: "bg-accent text-white border-accent", dot: "bg-accent" },
  dp: { label: "DP", block: "bg-[#FEF3C7] text-warn border-warn", dot: "border border-warn bg-[#FEF3C7]" },
  verifikasi: {
    label: "Perlu cek",
    block: "bg-lime text-lime-ink border-lime-ink/40 border-dashed",
    dot: "border border-dashed border-lime-ink/40 bg-lime",
  },
  member: { label: "Member", block: "bg-navy text-white border-navy", dot: "bg-navy" },
  blokir: {
    label: "Tutup",
    block:
      "text-stone border-line bg-[repeating-linear-gradient(135deg,#F1F5F9_0_6px,#fff_6px_12px)]",
    dot: "bg-[repeating-linear-gradient(135deg,#CBD5E1_0_2px,#fff_2px_4px)] border border-line",
  },
};

export function Hero() {
  return (
    <section className="bg-navy">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="min-w-0 lg:col-span-5 lg:pt-6">
          <p className="num inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.1em] text-navy-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Untuk semua venue olahraga
          </p>
          <h1 className="mt-6 text-[40px] font-extrabold leading-[1.02] text-white sm:text-[56px] lg:text-[44px] xl:text-[58px]">
            Jadwal penuh.
            <br />
            Kas cocok.
            <br />
            <span className="text-lime">Pulang tepat waktu.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-navy-muted sm:text-[17px]">
            Jadwal, booking online, kasir, dan tutup shift di satu aplikasi.
            Semua fitur ada di setiap paket. Tidak ada biaya per modul.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              id="mulai"
              href="#bantuan"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-lime px-5 py-3 text-[15px] font-semibold text-lime-ink transition-colors duration-200 hover:bg-[#BEF264]"
            >
              Minta Demo
              <ArrowRight size={16} />
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white"
            >
              Lihat cara kerjanya
            </a>
          </div>
          <p className="num mt-4 text-xs text-navy-muted">Demo bersama tim kami · Tanpa komitmen</p>

          <dl className="mt-10 grid max-w-md grid-cols-3 border-t border-white/15 pt-6">
            {[
              ["≤2 dtk", "jadwal sinkron antar tablet"],
              ["Rp0", "biaya tambahan per modul"],
              ["QRIS", "dicocokkan otomatis"],
            ].map(([k, v]) => (
              <div key={k} className="pr-3">
                <dt className="num text-lg font-semibold text-white">{k}</dt>
                <dd className="mt-1 text-xs leading-snug text-navy-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <LivePreview />
        </div>
      </div>
    </section>
  );
}

function LivePreview() {
  const [venueId, setVenueId] = useState(VENUES[0].id);
  const venue = VENUES.find((v) => v.id === venueId)!;
  const [selected, setSelected] = useState<string>(venue.slots[1].code);
  const slot = venue.slots.find((s) => s.code === selected) ?? venue.slots[0];

  function pickVenue(id: string) {
    const v = VENUES.find((x) => x.id === id)!;
    setVenueId(id);
    setSelected(v.slots[1].code);
  }

  return (
    <div className="rounded-xl bg-paper p-2 shadow-[0_18px_40px_-22px_rgba(15,23,42,.45)] sm:p-3">
      {/* Tab segmen */}
      <div role="tablist" aria-label="Contoh venue" className="flex gap-1 overflow-x-auto pb-2 sm:pb-3">
        {VENUES.map((v) => (
          <button
            key={v.id}
            role="tab"
            aria-selected={v.id === venueId}
            onClick={() => pickVenue(v.id)}
            className={cx(
              "shrink-0 rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200",
              v.id === venueId ? "bg-navy text-white" : "text-stone hover:bg-white hover:text-navy",
            )}
          >
            {v.tab}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-lg border border-line bg-white">
        {/* Bar atas aplikasi */}
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">{venue.name}</p>
            <p className="num truncate text-[11px] text-stone">venora.id/{venue.slug}</p>
          </div>
          <p className="num flex shrink-0 items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-medium text-ok">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            Sab 21 Nov · 18:56
          </p>
        </div>

        {/* Angka hari ini */}
        <div className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
          {[
            ["Booking hari ini", venue.metrics.booking.toString()],
            ["Pendapatan", rp(venue.metrics.revenue)],
            ["Terisi", `${venue.metrics.occupancy}%`],
            ["Perlu dicek", venue.metrics.pending.toString()],
          ].map(([label, value], i) => (
            <div
              key={label}
              className={cx(
                "px-4 py-3",
                i % 2 === 1 && "border-l border-line",
                i >= 2 && "border-t border-line sm:border-t-0",
                i === 2 && "sm:border-l",
              )}
            >
              <p className="text-[11px] text-stone">{label}</p>
              <p className={cx("num mt-0.5 text-[15px] font-semibold", i === 3 && venue.metrics.pending > 0 ? "text-accent" : "text-ink")}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Matriks jadwal */}
        <div className="overflow-x-auto">
          <div className="min-w-[480px] px-4 pb-2 pt-3">
            <div className="grid grid-cols-[64px_repeat(8,minmax(0,1fr))] text-[10px] text-muted">
              <span />
              {HOURS.map((h) => (
                <span key={h} className="num border-l border-line pl-1">
                  {h}:00
                </span>
              ))}
            </div>
            {venue.courts.map((court, ci) => (
              <div
                key={court}
                className="mt-1.5 grid h-10 grid-cols-[64px_repeat(8,minmax(0,1fr))] gap-y-0"
              >
                <span className="self-center text-xs font-semibold text-ink">{court}</span>
                {HOURS.map((h, hi) => (
                  <span
                    key={h}
                    className="border-l border-line"
                    style={{ gridColumn: hi + 2, gridRow: 1 }}
                  />
                ))}
                {venue.slots
                  .filter((s) => s.court === ci)
                  .map((s) => {
                    const span = Math.min(s.dur, 23 - s.start);
                    const active = s.code === slot.code;
                    return (
                      <button
                        key={s.code}
                        onClick={() => setSelected(s.code)}
                        style={{ gridColumn: `${s.start - 15 + 2} / span ${span}`, gridRow: 1 }}
                        className={cx(
                          "mx-px truncate rounded-[5px] border px-1.5 text-left text-[11px] font-semibold transition-shadow duration-200",
                          STATUS[s.status].block,
                          active && "ring-2 ring-ink ring-offset-2",
                        )}
                        aria-pressed={active}
                        aria-label={`${court} ${s.start}:00, ${s.name}, ${STATUS[s.status].label}`}
                      >
                        {s.name}
                      </button>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>

        {/* Legenda */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-b border-line px-4 pb-3 pt-1">
          {(Object.keys(STATUS) as Status[]).map((k) => (
            <span key={k} className="flex items-center gap-1.5 text-[11px] text-stone">
              <span className={cx("h-2.5 w-2.5 rounded-[3px]", STATUS[k].dot)} />
              {STATUS[k].label}
            </span>
          ))}
        </div>

        {/* Detail + aktivitas */}
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-line p-4 sm:border-b-0 sm:border-r">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="num text-[11px] text-stone">{slot.code}</p>
                <p className="truncate text-sm font-bold text-ink">{slot.name}</p>
              </div>
              <span
                className={cx(
                  "shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                  STATUS[slot.status].block,
                )}
              >
                {STATUS[slot.status].label}
              </span>
            </div>
            <p className="num mt-1 text-[11px] text-stone">
              {venue.courts[slot.court]} · {slot.start}:00–{slot.start + slot.dur}:00
            </p>
            {slot.status === "blokir" ? (
              <p className="mt-3 text-xs text-stone">{slot.via}. Slot tidak tampil di halaman booking.</p>
            ) : (
              <>
                <dl className="mt-3 space-y-1 text-xs">
                  <Row k="Total sewa" v={rp(slot.total)} />
                  <Row k="Dibayar" v={rp(slot.paid)} />
                  <Row k="Sisa" v={rp(Math.max(slot.total - slot.paid, 0))} strong />
                </dl>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-stone">
                  {slot.via.startsWith("QRIS") ? <QrCode size={12} /> : <Wallet size={12} />}
                  {slot.via}
                </p>
                <SlotAction key={venue.id + slot.code} status={slot.status} />
              </>
            )}
          </div>
          <div className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">Aktivitas</p>
            <ul className="mt-2 space-y-2">
              {venue.feed.map((f) => (
                <li key={f.time + f.text} className="flex items-baseline gap-2 text-xs">
                  <span className="num shrink-0 text-muted">{f.time}</span>
                  <span className="min-w-0 flex-1 truncate text-ink">{f.text}</span>
                  {f.amount !== undefined && <span className="num shrink-0 font-semibold text-ok">{rp(f.amount)}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="px-1 pt-2 text-[11px] text-stone">
        Ini tampilan Kasir Venora. Pilih jenis venue, lalu klik salah satu blok jadwal.
      </p>
    </div>
  );
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className="flex justify-between gap-2">
      <dt className="text-stone">{k}</dt>
      <dd className={cx("num", strong ? "font-semibold text-ink" : "text-ink")}>{v}</dd>
    </div>
  );
}

function SlotAction({ status }: { status: Status }) {
  const [done, setDone] = useState(false);
  const label =
    status === "verifikasi" ? "Cocokkan & verifikasi" : status === "dp" ? "Terima pelunasan" : "Check-in pemain";
  if (done) {
    return (
      <p className="mt-3 flex items-center gap-1.5 rounded-md bg-[#DCFCE7] px-3 py-2 text-xs font-semibold text-ok">
        <Check size={14} /> Tercatat. Muncul di laporan shift.
      </p>
    );
  }
  return (
    <button
      onClick={() => setDone(true)}
      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-accent-ink"
    >
      <CircleDot size={13} />
      {label}
    </button>
  );
}
