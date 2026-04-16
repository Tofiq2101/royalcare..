import { Circle } from "lucide-react";
import { doctors } from "@/data/doctors";

export function DoctorGrid() {
  return (
    <section id="doctors" className="scroll-mt-28 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sea-600">Komanda</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-deep md:text-4xl">Həkimlər və heyət</h2>
          <p className="mt-3 text-lg text-deep-muted">
            Hər kart real vaxtda status göstərir (demo). Əməkdaşlarımızın təcrübəsi və ixtisas istiqaməti şəffaf şəkildə təqdim olunur.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <article
              key={d.id}
              className="group overflow-hidden rounded-[1.75rem] border border-sea-100 bg-white shadow-glass transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-sea-100">
                <img
                  src={d.image}
                  alt={d.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      d.status === "available"
                        ? "bg-emerald-500/90 text-white"
                        : "bg-amber-500/95 text-white"
                    }`}
                  >
                    <Circle className="h-2.5 w-2.5 fill-current" />
                    {d.status === "available" ? "Mövcuddur" : "Məşğuldur"}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-deep">{d.name}</h3>
                <p className="mt-1 text-sm text-deep-muted">{d.specialty}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
