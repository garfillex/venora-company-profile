/** Nomor WhatsApp tim Venora (format internasional, tanpa +). */
export const WA_NUMBER = "6289606853329";

/** Link wa.me dengan pesan pembuka yang sudah terisi. */
export function waLink(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA = {
  chat: waLink("Halo tim Venora, saya mau bertanya tentang Venora."),
  demo: waLink("Halo tim Venora, saya mau minta demo untuk venue saya."),
  plan: (name: string) => waLink(`Halo tim Venora, saya tertarik dengan paket ${name}.`),
};

/** Atribut untuk link yang membuka WhatsApp di tab baru. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
