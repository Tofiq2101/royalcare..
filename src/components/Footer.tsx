import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const wa = "https://wa.me/994703920232";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-28 border-t border-sea-100 bg-sea-50/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-deep text-sm font-semibold text-white">
                RC
              </span>
              <span className="text-lg font-semibold text-deep">RoyalCore</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-deep-muted">
              Müasir diaqnostika, ağıllı növbə və 24/7 təcili dəstək — bir ünvanda.
            </p>
          </div>

          <div className="space-y-3 text-sm text-deep-muted">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">Əlaqə</p>
            <a
              href="tel:+994703920232"
              className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-deep shadow-sm ring-1 ring-sea-100 transition hover:ring-sea-200"
            >
              <Phone className="h-4 w-4 text-sea-600" />
              +994 70 392 02 32
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-2xl bg-emerald-600 px-3 py-2 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ilə yazın
            </a>
            <p className="flex items-start gap-2 rounded-2xl bg-white px-3 py-2 shadow-sm ring-1 ring-sea-100">
              <Mail className="mt-0.5 h-4 w-4 text-sea-600" />
              info@royalcore.health
            </p>
          </div>

          <div className="space-y-3 text-sm text-deep-muted">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">Ünvan</p>
            <p className="flex items-start gap-2 rounded-2xl bg-white px-3 py-3 shadow-sm ring-1 ring-sea-100">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
              Bakı, Azərbaycan — RoyalCore Tibb Mərkəzi (demo ünvan)
            </p>
            <p className="text-xs leading-relaxed">
              İctimai yerləşdirmə üçün <span className="font-semibold text-deep">npm run build</span> çıxışını statik hostinqə yükləyin
              (Vercel, Netlify, GitHub Pages).
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-sea-100 pt-8 text-xs text-deep-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} RoyalCore. Bütün hüquqlar qorunur.</p>
          <div className="flex flex-wrap gap-4">
            <a className="hover:text-deep" href="#about">
              Haqqımızda
            </a>
            <a className="hover:text-deep" href="#queue">
              Növbə
            </a>
            <a className="hover:text-deep" href={wa} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
