import { PhoneCall } from "lucide-react";

const wa = "https://wa.me/994703920232";

export function EmergencyFAB() {
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <a
        href="tel:+994703920232"
        className="animate-pulse-soft inline-flex items-center gap-2 rounded-full bg-urgent px-4 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-lift md:px-5 md:text-sm"
      >
        <PhoneCall className="h-4 w-4 md:h-5 md:w-5" strokeWidth={2} />
        24/7 Təcili Yardım
      </a>
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-emerald-700 md:text-sm"
      >
        WhatsApp
      </a>
    </div>
  );
}
