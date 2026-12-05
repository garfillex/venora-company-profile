"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cx } from "@/lib/format";
import { SectionHead } from "./SectionHead";
import { WA, external } from "@/lib/contact";

const QA = [
  {
    q: "Apa bedanya Basic, Medium, dan Enterprise?",
    a: "Fiturnya sama persis. Booking online, kasir, QRIS, tutup shift, member, dan laporan ada di semua paket. Yang berbeda kapasitas: jumlah venue, lapangan, tablet, dan staf. Di Enterprise, semua batas itu diatur sesuai kebutuhan Anda, termasuk integrasi dan laporan khusus.",
  },
  {
    q: "Kalau internet di venue putus, kasir bagaimana?",
    a: "Jadwal dan data terakhir tetap bisa dibaca di tablet, dan banner merah muncul. Transaksi baru dan perubahan jadwal ditahan sampai koneksi kembali, supaya tidak ada dua orang memesan slot yang sama. Untuk jaga-jaga, hotspot dari HP sudah cukup.",
  },
  {
    q: "Perangkat apa yang perlu saya beli?",
    a: "Kalau sudah punya tablet Android, tidak perlu beli apa-apa. Backoffice dibuka dari browser di laptop atau HP. Printer struk thermal bluetooth 58 mm opsional.",
  },
  {
    q: "Bagaimana uang dari booking online sampai ke saya?",
    a: "Pembayaran QRIS masuk ke akun pembayaran venue Anda. Kode unik di nominal membuat setiap pembayaran otomatis cocok dengan booking-nya. Biaya QRIS mengikuti ketentuan penyedia pembayaran dan ditampilkan sebelum Anda mengaktifkannya.",
  },
  {
    q: "Saya masih pakai buku dan Excel. Pindahnya repot?",
    a: "Tidak. Daftar lapangan, harga per jam, dan member rutin bisa diisi dalam satu sore. Booking yang sudah ada untuk minggu depan cukup diinput ulang atau dikirim ke tim kami dalam format Excel, nanti kami bantu masukkan.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="bantuan" className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:pb-24 lg:pt-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead index="05" label="Bantuan" title="Yang biasanya ditanyakan dulu." />
          <p className="mt-4 text-base text-stone">
            Pertanyaan lain bisa dikirim lewat WhatsApp ke tim Venora.
          </p>
          <a
            href={WA.chat}
            {...external}
            className="mt-5 inline-flex rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-ink"
          >
            Chat tim Venora
          </a>
        </div>

        <ul className="border-t border-line lg:col-span-8">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-line">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-start justify-between gap-4 py-5 text-left"
                  >
                    <span className="flex gap-4 text-[17px] font-bold leading-snug tracking-[-0.01em] text-ink sm:text-lg">
                      <span className="num pt-0.5 text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {item.q}
                    </span>
                    <span
                      className={cx(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                        isOpen ? "bg-lime text-lime-ink" : "bg-accent-soft text-accent",
                      )}
                    >
                      <Plus size={16} className={cx("transition-transform duration-200", isOpen && "rotate-45")} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={cx(
                    "grid transition-[grid-template-rows] duration-200",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pl-9 pr-10 text-base leading-[1.6] text-stone">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
