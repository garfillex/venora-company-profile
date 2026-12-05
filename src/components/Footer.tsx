import { ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { WA, external } from "@/lib/contact";

const COLS = [
  {
    title: "Produk",
    links: ["Jadwal & booking", "Kasir & open bill", "Tutup shift", "Member rutin", "Laporan"],
  },
  {
    title: "Solusi",
    links: ["Padel & tenis", "Futsal & mini soccer", "Badminton & GOR", "Billiard & snooker", "Banyak venue"],
  },
  {
    title: "Harga",
    links: ["Paket & harga", "Bandingkan paket", "Untuk grup venue"],
  },
  {
    title: "Bantuan",
    links: ["Pertanyaan umum", "Panduan mulai", "Status layanan", "Hubungi kami"],
  },
];

export function Footer() {
  return (
    <footer>
      {/* CTA penutup */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="text-[34px] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-[48px] lg:text-[56px]">
              Coba dulu dengan <span className="text-lime">jadwal venue Anda.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.6] text-navy-muted sm:text-lg">
              Kirim daftar lapangan atau meja dan harga per jamnya. Tim kami menyiapkan demo dengan data itu, lalu membantu pemasangan di venue Anda.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              href={WA.demo}
              {...external}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-lime px-6 py-3 text-[15px] font-semibold text-lime-ink transition-colors duration-200 hover:bg-[#BEF264]"
            >
              Minta Demo
              <ArrowRight size={16} />
            </a>
            <p className="text-sm text-navy-muted">Demo gratis, dijadwalkan lewat WhatsApp</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">
              Kasir dan booking untuk venue olahraga di Indonesia: lapangan, GOR, dan meja billiard.
            </p>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-sm font-bold text-ink">{c.title}</p>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href={l === "Hubungi kami" ? WA.chat : "#"}
                      {...(l === "Hubungi kami" ? external : {})}
                      className="text-sm text-stone transition-colors duration-200 hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Venora</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink">Syarat layanan</a>
            <a href="#" className="hover:text-ink">Kebijakan privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
