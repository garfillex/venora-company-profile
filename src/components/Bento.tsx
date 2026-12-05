import { Bell, CalendarClock, KeyRound, Package, Repeat, ScrollText, Smartphone, Undo2 } from "lucide-react";
import { SectionHead } from "./SectionHead";

function Card({
  className = "",
  icon: Icon,
  title,
  desc,
  children,
}: {
  className?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <article className={`flex flex-col rounded-lg bg-white p-5 transition-shadow duration-200 hover:shadow-[0_0_0_3px_#A3E635] ${className}`}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
          <Icon size={15} />
        </span>
        <h3 className="text-base font-extrabold tracking-[-0.015em] text-ink">{title}</h3>
      </div>
      <p className="mt-1.5 text-[15px] leading-[1.5] text-stone">{desc}</p>
      <div className="mt-5 flex-1">{children}</div>
    </article>
  );
}

const WEEK = [
  { d: "Sen", v: 54 },
  { d: "Sel", v: 71 },
  { d: "Rab", v: 48 },
  { d: "Kam", v: 63 },
  { d: "Jum", v: 82 },
  { d: "Sab", v: 96 },
  { d: "Min", v: 91 },
];

export function Bento() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:pb-24 lg:pt-28">
        <SectionHead
          index="03"
          dark
          label="Modul"
          title="Semua modul terhubung. Tidak ada yang dijual terpisah."
          sub="Booking yang dibayar di web langsung muncul di tablet kasir. Kasir tutup shift, angkanya langsung ada di HP pemilik."
        />

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {/* Jadwal realtime — besar */}
          <Card
            className="lg:col-span-4 lg:row-span-2"
            icon={CalendarClock}
            title="Jadwal realtime di semua tablet"
            desc="Dua kasir menekan slot yang sama: yang pertama tercatat, yang kedua langsung diberi tahu."
          >
            <div className="rounded-md border border-line">
              <div className="flex items-center justify-between border-b border-line px-3 py-2">
                <span className="num text-[11px] text-stone">Okupansi minggu ini</span>
                <span className="num rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-lime-ink">rata-rata 72%</span>
              </div>
              <div className="flex h-40 items-end gap-2 px-3 pb-2 pt-4 sm:gap-3">
                {WEEK.map((w) => (
                  <div key={w.d} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="num text-[10px] text-stone">{w.v}%</span>
                    <div
                      className={`w-full rounded-t-[3px] ${w.d === "Sab" ? "bg-lime" : "bg-accent"}`}
                      style={{ height: `${w.v}px` }}
                    />
                    <span className="text-[11px] text-stone">{w.d}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-md bg-[#FEF3C7] px-3 py-2 text-xs text-warn">
              <span className="num shrink-0 font-semibold">19:02</span>
              Slot Lap 1 · 20:00 sudah diproses oleh Dedi di Tablet Kasir 2.
            </div>
          </Card>

          <Card
            className="lg:col-span-2"
            icon={Bell}
            title="Notifikasi WhatsApp"
            desc="Konfirmasi booking dan pengingat H-1 terkirim otomatis."
          >
            <div className="rounded-md rounded-tl-none bg-[#DCFCE7] p-3 text-xs leading-relaxed text-ink">
              <p className="font-semibold">Padel Kemang</p>
              <p className="mt-1 text-stone">
                Booking <span className="num text-ink">BK-7F2K9Q</span> terkonfirmasi. Min 22 Nov, 09:00, Lap 2.
              </p>
              <p className="num mt-1 text-right text-[10px] text-muted">08:14 ✓✓</p>
            </div>
          </Card>

          <Card
            className="lg:col-span-2"
            icon={Repeat}
            title="Member rutin"
            desc="Jadwal mingguan dikunci. Tagihan bulanan satu link."
          >
            <ul className="space-y-1.5 text-xs">
              {[
                ["Sel 1 Des", "Lunas"],
                ["Sel 8 Des", "Lunas"],
                ["Sel 15 Des", "Menunggu"],
              ].map(([d, s]) => (
                <li key={d} className="flex justify-between">
                  <span className="num text-ink">{d} · 19:00</span>
                  <span className={`rounded px-1.5 font-semibold ${s === "Lunas" ? "bg-[#DCFCE7] text-ok" : "bg-[#FEF3C7] text-warn"}`}>{s}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="lg:col-span-2" icon={Undo2} title="Aturan refund" desc="Ditetapkan sekali, dihitung otomatis saat batal.">
            <div className="grid grid-cols-3 overflow-hidden rounded-md border border-line text-center">
              {[
                ["≥24 jam", "100%"],
                ["6–24 jam", "50%"],
                ["<6 jam", "0%"],
              ].map(([k, v], i) => (
                <div key={k} className={`py-2 ${["bg-[#DCFCE7] text-ok", "bg-[#FEF3C7] text-warn", "bg-[#FEE2E2] text-[#B91C1C]"][i]}`}>
                  <p className="num text-base font-semibold">{v}</p>
                  <p className="text-[10px] text-stone">{k}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-2" icon={Package} title="Stok & sewa alat" desc="Berkurang saat terjual. Diingatkan sebelum habis.">
            <ul className="space-y-2 text-xs">
              {[
                ["Shuttlecock", 4, 40],
                ["Air mineral", 62, 120],
                ["Raket sewa", 9, 12],
              ].map(([n, v, max]) => (
                <li key={n as string}>
                  <div className="flex justify-between">
                    <span className="text-ink">{n}</span>
                    <span className={`num ${(v as number) < 10 ? "font-semibold text-warn" : "text-stone"}`}>
                      {v}/{max}
                    </span>
                  </div>
                  <div className="mt-1 h-1 rounded-full bg-mist">
                    <div className={`h-1 rounded-full ${(v as number) < 10 ? "bg-warn" : "bg-accent"}`} style={{ width: `${((v as number) / (max as number)) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="lg:col-span-2" icon={KeyRound} title="PIN & peran" desc="Kasir, admin, pemilik. Aksi sensitif minta PIN pengelola.">
            <div className="flex items-center justify-between rounded-md border border-line px-3 py-2">
              <span className="text-xs text-ink">Void Rp35.000</span>
              <span className="num flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <span key={i} className={`h-2 w-2 rounded-full ${i <= 3 ? "bg-accent" : "border border-accent"}`} />
                ))}
              </span>
            </div>
          </Card>

          <Card className="lg:col-span-2" icon={ScrollText} title="Riwayat aktivitas" desc="Setiap batal, void, dan kas keluar tercatat dengan nama staf dan alasannya.">
            <ul className="space-y-1.5 text-xs">
              {[
                ["19:20", "Dedi", "Kas keluar · beli es batu"],
                ["18:05", "Sari", "Pindah Lap 1 → Lap 3"],
              ].map(([t, w, a]) => (
                <li key={t} className="flex gap-2">
                  <span className="num text-muted">{t}</span>
                  <span className="font-semibold text-accent">{w}</span>
                  <span className="truncate text-stone">{a}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="sm:col-span-2 lg:col-span-4" icon={Smartphone} title="Pakai perangkat yang ada" desc="Kasir di tablet Android. Backoffice di laptop atau HP. Struk lewat printer thermal bluetooth.">
            <div className="flex flex-wrap gap-2">
              {["Tablet Android 8+", "Chrome / Safari", "Printer thermal 58 mm", "Laci kas", "Scanner QR kamera"].map((d) => (
                <span key={d} className="num rounded bg-accent-soft px-2 py-1 text-[11px] font-medium text-navy">
                  {d}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
