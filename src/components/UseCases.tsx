"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cx } from "@/lib/format";
import { SectionHead } from "./SectionHead";

type Segment = {
  id: string;
  tab: string;
  who: string;
  note: string;
  rows: { problem: string; fix: string }[];
};

const SEGMENTS: Segment[] = [
  {
    id: "padel",
    tab: "Padel & tenis",
    who: "2–6 lapangan, harga per jam tinggi, pemain pesan lewat WhatsApp.",
    note: "Satu booking ganda di jam prime bisa menghapus untung satu malam.",
    rows: [
      {
        problem: "Admin balas chat satu-satu. Slot jam 7 malam dipesan dua orang.",
        fix: "Pemain pilih slot sendiri di venora.id/nama-venue. Slot yang sudah dipesan langsung terkunci.",
      },
      {
        problem: "DP via transfer harus dicek manual ke mutasi rekening.",
        fix: "QRIS dengan kode unik. Pembayaran dicocokkan ke booking tanpa buka m-banking.",
      },
      {
        problem: "Pemain batal mendadak, DP mau dikembalikan berapa?",
        fix: "Aturan refund Anda tentukan sekali: 100% ≥24 jam, 50% 6–24 jam, 0% di bawah 6 jam.",
      },
      {
        problem: "Raket dan bola disewa, tapi lupa ditagih.",
        fix: "Sewa alat masuk open bill per lapangan. Belum dikembalikan, belum bisa ditutup.",
      },
    ],
  },
  {
    id: "futsal",
    tab: "Futsal & mini soccer",
    who: "Pelanggan tim dan komunitas, jadwal rutin mingguan, banyak transaksi tunai.",
    note: "Tim yang sama datang tiap minggu. Seharusnya tidak perlu booking ulang tiap kali.",
    rows: [
      {
        problem: "Jadwal tim langganan dicatat di buku. Kadang terlupa, lapangan dijual ke orang lain.",
        fix: "Member rutin: slot Selasa 19:00 dikunci untuk 4 minggu, tagihan dikirim satu link.",
      },
      {
        problem: "Uang patungan 10 orang, ada yang transfer, ada yang tunai.",
        fix: "Satu tagihan bisa dibayar patungan. Setiap orang bayar bagiannya, sisa tetap terlihat.",
      },
      {
        problem: "Lapangan juga dijual di aplikasi lain, jadwal jadi tabrakan.",
        fix: "Blokir slot dari marketplace dalam dua ketukan. Halaman booking Anda ikut menyesuaikan.",
      },
    ],
  },
  {
    id: "badminton",
    tab: "Badminton & GOR",
    who: "Banyak lapangan, harga per jam rendah, volume transaksi tinggi.",
    note: "Selisih Rp10.000 per shift, dua shift sehari, jadi Rp7,3 juta setahun.",
    rows: [
      {
        problem: "Kasir ganti shift, uang di laci tidak pernah pas.",
        fix: "Tutup shift menghitung kas seharusnya. Kasir isi jumlah fisik, selisih tercatat dengan alasan.",
      },
      {
        problem: "Shuttlecock dan minuman dijual tanpa catatan stok.",
        fix: "Stok berkurang otomatis setiap terjual. Barang habis muncul di dashboard pemilik.",
      },
      {
        problem: "Pemilik baru tahu angka hari ini besok pagi.",
        fix: "Pendapatan, okupansi, dan kas per shift terlihat di HP pemilik saat itu juga.",
      },
    ],
  },
  {
    id: "billiard",
    tab: "Billiard & snooker",
    who: "Meja disewa per jam atau main bebas, ramai sampai larut, banyak pesanan makanan dan minuman.",
    note: "Argo yang lupa dimulai atau dihentikan bocor sedikit demi sedikit setiap malam.",
    rows: [
      {
        problem: "Jam mulai main dicatat di kertas. Tamu bilang baru main satu jam.",
        fix: "Argo meja dimulai dari tablet. Durasi dan biaya terlihat berjalan, dihitung otomatis saat dihentikan.",
      },
      {
        problem: "Pesanan kopi dan mi ditulis terpisah, lupa digabung ke tagihan meja.",
        fix: "Makanan dan minuman masuk open bill meja yang sama. Tamu bayar sekali di akhir.",
      },
      {
        problem: "Meja VIP dipesan lewat chat. Tamu datang, mejanya sudah terisi.",
        fix: "Meja bisa dibooking online seperti lapangan, lengkap dengan DP lewat QRIS.",
      },
    ],
  },
  {
    id: "multi",
    tab: "Banyak venue",
    who: "Satu pemilik, dua venue atau lebih, admin dan kasir berbeda di tiap lokasi.",
    note: "Rekap tiga venue tidak seharusnya menunggu akhir bulan.",
    rows: [
      {
        problem: "Setiap venue pakai cara catat sendiri. Rekap akhir bulan makan dua hari.",
        fix: "Semua venue di satu akun. Laporan bisa dilihat per venue atau digabung.",
      },
      {
        problem: "Kasir bisa membatalkan transaksi tanpa jejak.",
        fix: "Batal, void, dan kas keluar wajib alasan dan PIN pengelola. Semua masuk riwayat aktivitas.",
      },
      {
        problem: "Tablet kasir hilang atau ganti perangkat.",
        fix: "Lepas tablet dari backoffice dengan kode pemilik. Data tersimpan di server, jadi tidak ikut hilang.",
      },
      {
        problem: "Harga beda per venue dan per jam.",
        fix: "Harga diatur per lapangan, per hari, per jam. Jam prime dan akhir pekan tidak perlu diingat kasir.",
      },
    ],
  },
];

export function UseCases() {
  const [id, setId] = useState(SEGMENTS[0].id);
  const seg = SEGMENTS.find((s) => s.id === id)!;

  return (
    <section id="solusi" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <SectionHead
          index="01"
          label="Solusi"
          title="Satu sistem yang mengikuti cara kerja usaha Anda."
          sub="Masalah venue futsal tidak sama dengan meja billiard. Pilih yang paling mirip dengan usaha Anda."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div role="tablist" aria-label="Jenis usaha" className="flex min-w-0 gap-2 overflow-x-auto lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible">
            {SEGMENTS.map((s, i) => {
              const active = s.id === id;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setId(s.id)}
                  className={cx(
                    "shrink-0 rounded-md border px-3 py-2 text-left text-sm font-semibold transition-colors duration-200",
                    "lg:flex lg:items-center lg:justify-between lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-4 lg:text-base",
                    active
                      ? "border-navy bg-navy text-white lg:border-t-2 lg:border-accent lg:bg-transparent lg:text-navy"
                      : "border-line bg-white text-stone hover:text-navy lg:border-line lg:bg-transparent",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className={cx("num hidden text-xs lg:inline", active ? "text-accent" : "text-muted")}>0{i + 1}</span>
                    {s.tab}
                  </span>
                  <ArrowRight
                    size={16}
                    className={cx("hidden text-accent transition-opacity duration-200 lg:block", active ? "opacity-100" : "opacity-0")}
                  />
                </button>
              );
            })}
            <div className="hidden border-t border-line lg:block" />
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-lg border border-line bg-white">
              <div className="bg-navy p-5 sm:p-6">
                <p className="text-sm text-navy-muted">{seg.who}</p>
                <p className="mt-2 text-lg font-bold leading-snug text-white sm:text-xl">{seg.note}</p>
              </div>
              <div className="hidden grid-cols-2 border-b border-line px-6 py-2 sm:grid">
                <p className="num text-[11px] uppercase tracking-[0.1em] text-warn">Yang terjadi sekarang</p>
                <p className="num pl-6 text-[11px] uppercase tracking-[0.1em] text-accent">Dengan Venora</p>
              </div>
              <ol className="divide-y divide-line">
                {seg.rows.map((r, i) => (
                  <li key={r.problem} className="grid gap-2 p-5 sm:grid-cols-2 sm:gap-0 sm:p-6">
                    <p className="flex gap-3 text-[15px] leading-relaxed text-stone sm:pr-6">
                      <span className="num pt-0.5 text-xs font-semibold text-warn">{String(i + 1).padStart(2, "0")}</span>
                      <span>{r.problem}</span>
                    </p>
                    <p className="ml-7 rounded-r-md bg-accent-soft py-2.5 pl-4 pr-3 text-[15px] font-medium leading-relaxed text-navy shadow-[inset_3px_0_0_#2563EB] sm:ml-6">
                      {r.fix}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
