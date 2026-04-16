import {
  Activity,
  Baby,
  Bone,
  Brain,
  HeartPulse,
  Sparkles,
  Stethoscope,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { adviseFromComplaint, urgencyNote } from "@/logic/symptomAdvisor";

const ICONS: Record<string, LucideIcon> = {
  HeartPulse,
  Brain,
  Stethoscope,
  Wind,
  Baby,
  Bone,
  Sparkles,
  Activity,
};

export function SymptomChecker() {
  const [text, setText] = useState("");
  const result = useMemo(() => adviseFromComplaint(text), [text]);
  const Icon = ICONS[result.icon] ?? Activity;

  return (
    <section id="symptom" className="scroll-mt-28 bg-gradient-to-b from-white to-sea-50/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sea-600">Süni intellekt</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-deep md:text-4xl">AI Semptom Yoxlayıcı</h2>
            <p className="mt-3 text-lg text-deep-muted">
              Şikayətinizi qısaca yazın — sistem açar sözlərə əsasən hansı ixtisasa üstünlük verməyinizi təklif edir.
              Bu, həkim əvəzi deyil; təcili əlamətlərdə birbaşa təcili yardımla əlaqə saxlayın.
            </p>
            <div className="mt-6 rounded-3xl border border-sea-100 bg-white p-5 shadow-glass">
              <label className="text-sm font-medium text-deep" htmlFor="complaint">
                Şikayətiniz
              </label>
              <textarea
                id="complaint"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                placeholder="Məsələn: sinədə sıxılma, nəfəs almaq çətinliyi..."
                className="mt-2 w-full resize-none rounded-2xl border border-sea-100 bg-sea-50/30 px-4 py-3 text-sm text-deep outline-none ring-sea-300/40 transition focus:border-sea-300 focus:ring-4"
              />
              <p className="mt-2 text-xs text-deep-muted">Məlumat brauzerinizdə saxlanılır, serverə göndərilmir.</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-sea-100 bg-deep p-6 text-white shadow-lift md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Icon className="h-7 w-7 text-sea-200" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sea-200">Təklif olunan istiqamət</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{result.specialty}</h3>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-sea-100/95">{result.reason}</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-sea-50">
              {urgencyNote(result.urgency)}
            </div>
            <a
              href="#queue"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-deep transition hover:bg-sea-50"
            >
              Bu istiqamətə növbə götür
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
