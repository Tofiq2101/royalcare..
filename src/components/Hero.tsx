import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sea-50/80 via-white to-white pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-sea-200/40 blur-3xl" />
        <div className="absolute -right-16 top-40 h-80 w-80 rounded-full bg-sea-300/30 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-8 md:pb-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sea-100 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-800 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-sea-500" />
            RoyalCore Health
          </div>
          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-deep md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Sağlamlığınız üçün <span className="text-sea-700">ağıllı</span> və rahat xəstəxana təcrübəsi.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-deep-muted">
            Prioritetli növbə, şəffaf proses və müasir diaqnostika — hamısı təmiz, minimalist interfeysdə.
            Təcili hallar üçün xüsusi sıra, qazilər və veteranlar üçün hörmətli qəbul.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#queue"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-deep px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-sea-950"
            >
              Növbə götür
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="#symptom"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sea-200/80 bg-white px-7 py-3.5 text-sm font-semibold text-deep shadow-sm transition hover:border-sea-300"
            >
              AI məsləhət
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3 rounded-3xl border border-sea-100 bg-white/70 p-4 shadow-glass backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sea-50 text-sea-700">
                <ShieldCheck className="h-5 w-5" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-semibold text-deep">Təhlükəsiz mühit</p>
                <p className="text-sm text-deep-muted">Standartlara uyğun dezinfeksiya və protokollar.</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-3xl border border-sea-100 bg-white/70 p-4 shadow-glass backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-urgent-soft text-urgent">
                <span className="text-xs font-bold">SOS</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-deep">24/7 təcili xətt</p>
                <p className="text-sm text-deep-muted">Hər an əlçatan operator və təcili briqada koordinasiyası.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sea-100/80 to-white opacity-80 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-lift">
            <div className="aspect-[4/5] w-full bg-gradient-to-br from-deep via-sea-900 to-sea-700">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
                alt="RoyalCore müasir interyer"
                className="h-full w-full object-cover opacity-95 mix-blend-normal"
                loading="eager"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent p-6 text-white">
              <p className="text-sm font-medium text-sea-100">RoyalCore Campus</p>
              <p className="text-lg font-semibold">İşıqlı otaqlar, sakit gözləmə zonaları</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
