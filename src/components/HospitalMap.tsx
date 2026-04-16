import { hospitalNavItems } from "@/data/hospitalNav";

export function HospitalMap() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sea-600">Naviqasiya</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-deep md:text-4xl">Xəstəxana daxili istiqamətlər</h2>
          <p className="mt-3 text-lg text-deep-muted">
            Şöbələri vizual ikonlarla tapın — qəbuldan laboratoriyaya qədər intuitiv xəritə.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {hospitalNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-[1.5rem] border border-sea-100 bg-gradient-to-b from-white to-sea-50/40 p-5 shadow-glass transition hover:-translate-y-0.5 hover:border-sea-200 hover:shadow-lift"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sea-800 shadow-sm ring-1 ring-sea-100 transition group-hover:scale-[1.03]">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-deep">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-deep-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
