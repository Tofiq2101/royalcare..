import { CheckCircle2 } from "lucide-react";

const points = [
  "Prioritetli növbə alqoritmi: təcili hallar həmişə öndə.",
  "Qazilər və veteranlar üçün xüsusi qəbul axını.",
  "Şəffaf gözləmə vaxtı və real vaxtda sıra izləmə (demo).",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-28 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sea-600">Haqqımızda</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-deep md:text-4xl">
            RoyalCore — etibarlı tibb, sadə təcrübə.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-deep-muted">
            Biz müasir diaqnostika və multidisiplin komanda ilə fərdi yanaşmanı birləşdiririk. Minimalist dizayn
            məqsədimiz stressi azaltmaq və diqqəti sağlamlığınıza yönləndirməkdir.
          </p>
        </div>
        <ul className="space-y-4">
          {points.map((p) => (
            <li
              key={p}
              className="flex gap-3 rounded-3xl border border-sea-100 bg-sea-50/40 p-5 shadow-glass transition hover:border-sea-200"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sea-600" strokeWidth={2} />
              <span className="text-base leading-relaxed text-deep">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
