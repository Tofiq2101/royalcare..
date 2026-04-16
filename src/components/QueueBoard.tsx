import { Clock, ListOrdered, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import {
  formatTicket,
  nextTicketNumber,
  priorityBadgeClass,
  priorityLabel,
  sortQueue,
  type PatientPriority,
  type QueueEntry,
} from "@/logic/queuePriority";

const departments = [
  "Ümumi Terapiya",
  "Kardiologiya",
  "Nevrologiya",
  "Pediatriya",
  "Travmatologiya",
  "Cərrahiyyə",
];

function makeId(): string {
  return crypto.randomUUID?.() ?? `id-${Math.random().toString(36).slice(2)}`;
}

const demoSeed: QueueEntry[] = [
  {
    id: "seed-1",
    name: "Nümunə: A. M.",
    priority: "standard",
    department: "Ümumi Terapiya",
    createdAt: Date.now() - 1000 * 60 * 12,
    ticket: "#014",
  },
  {
    id: "seed-2",
    name: "Nümunə: V. K.",
    priority: "veteran",
    department: "Kardiologiya",
    createdAt: Date.now() - 1000 * 60 * 8,
    ticket: "#015",
  },
  {
    id: "seed-3",
    name: "Nümunə: E. R.",
    priority: "emergency",
    department: "Travmatologiya",
    createdAt: Date.now() - 1000 * 60 * 2,
    ticket: "#016",
  },
];

export function QueueBoard() {
  const [entries, setEntries] = useState<QueueEntry[]>(demoSeed);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState(departments[0]);
  const [priority, setPriority] = useState<PatientPriority>("standard");

  const sorted = useMemo(() => sortQueue(entries), [entries]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    setEntries((prev) => {
      const ticket = formatTicket(nextTicketNumber(prev));
      const next: QueueEntry = {
        id: makeId(),
        name: trimmed,
        priority,
        department,
        createdAt: Date.now(),
        ticket,
      };
      return [...prev, next];
    });
    setName("");
  }

  return (
    <section id="queue" className="scroll-mt-28 bg-gradient-to-b from-sea-50/50 to-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sea-600">Ağıllı növbə</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-deep md:text-4xl">
              Prioritetli sıra — ədalətli və sürətli.
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-deep-muted">
              Təcili hallar qırmızı, qazilər/veteranlar qızılı, digər pasiyentlər standart axında sıralanır.
              Göstərilən sıra demo simulyasiyadır.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sea-100 bg-white px-4 py-2 text-xs font-semibold text-sea-800 shadow-sm">
            <Sparkles className="h-4 w-4 text-sea-500" />
            Canlı demo sıra
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-sea-100 bg-white p-6 shadow-lift md:p-8"
          >
            <h3 className="text-lg font-semibold text-deep">Növbə al</h3>
            <p className="mt-1 text-sm text-deep-muted">Məlumatlarınız yalnız brauzerinizdə saxlanılır (demo).</p>

            <label className="mt-6 block text-sm font-medium text-deep" htmlFor="patient-name">
              Ad, soyad
            </label>
            <input
              id="patient-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Məsələn: Aylin Məmmədova"
              className="mt-2 w-full rounded-2xl border border-sea-100 bg-sea-50/30 px-4 py-3 text-sm text-deep outline-none ring-sea-300/40 transition focus:border-sea-300 focus:ring-4"
              autoComplete="name"
            />

            <label className="mt-5 block text-sm font-medium text-deep" htmlFor="dept">
              Şöbə
            </label>
            <select
              id="dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-sea-100 bg-white px-4 py-3 text-sm text-deep outline-none ring-sea-300/40 transition focus:border-sea-300 focus:ring-4"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <fieldset className="mt-6">
              <legend className="text-sm font-medium text-deep">Pasiyent statusu</legend>
              <p className="mt-1 text-xs text-deep-muted">Prioritet seçimi növbə sıralamasına təsir edir.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <label
                  className={`flex cursor-pointer flex-col rounded-2xl border px-4 py-3 text-sm transition ${
                    priority === "emergency"
                      ? "border-urgent/40 bg-urgent-soft ring-2 ring-urgent/25"
                      : "border-sea-100 bg-white hover:border-sea-200"
                  }`}
                >
                  <span className="font-semibold text-urgent">Təcili hal</span>
                  <span className="mt-1 text-xs text-deep-muted">Ən yüksək prioritet</span>
                  <input
                    type="radio"
                    name="priority"
                    className="sr-only"
                    checked={priority === "emergency"}
                    onChange={() => setPriority("emergency")}
                  />
                </label>
                <label
                  className={`flex cursor-pointer flex-col rounded-2xl border px-4 py-3 text-sm transition ${
                    priority === "veteran"
                      ? "border-honor/40 bg-honor-soft ring-2 ring-honor/20"
                      : "border-sea-100 bg-white hover:border-sea-200"
                  }`}
                >
                  <span className="font-semibold text-honor">Qazi / Veteran</span>
                  <span className="mt-1 text-xs text-deep-muted">Standartdan öndə</span>
                  <input
                    type="radio"
                    name="priority"
                    className="sr-only"
                    checked={priority === "veteran"}
                    onChange={() => setPriority("veteran")}
                  />
                </label>
                <label
                  className={`flex cursor-pointer flex-col rounded-2xl border px-4 py-3 text-sm transition ${
                    priority === "standard"
                      ? "border-sea-300/60 bg-sea-50 ring-2 ring-sea-200/60"
                      : "border-sea-100 bg-white hover:border-sea-200"
                  }`}
                >
                  <span className="font-semibold text-deep">Standart növbə</span>
                  <span className="mt-1 text-xs text-deep-muted">Ümumi sıra</span>
                  <input
                    type="radio"
                    name="priority"
                    className="sr-only"
                    checked={priority === "standard"}
                    onChange={() => setPriority("standard")}
                  />
                </label>
              </div>
            </fieldset>

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-deep py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-sea-950"
            >
              Növbəyə yazıl
            </button>
          </form>

          <div className="rounded-[2rem] border border-sea-100 bg-white p-6 shadow-glass md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sea-50 text-sea-800">
                  <ListOrdered className="h-5 w-5" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-deep">Canlı sıra</h3>
                  <p className="text-xs text-deep-muted">Əvvəl təcili, sonra qazi/veteran, sonra standart.</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-sea-50 px-3 py-1 text-xs font-semibold text-sea-900">
                <Clock className="h-3.5 w-3.5" />
                Demo
              </span>
            </div>

            <ol className="mt-6 space-y-3">
              {sorted.map((e, idx) => (
                <li
                  key={e.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-sea-100 bg-sea-50/20 px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-xs font-bold text-deep shadow-sm">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-deep">{e.name}</p>
                      <p className="truncate text-xs text-deep-muted">{e.department}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${priorityBadgeClass(e.priority)}`}>
                      {priorityLabel(e.priority)}
                    </span>
                    <span className="text-xs font-semibold text-sea-800">{e.ticket}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-2xl border border-dashed border-sea-200 bg-white/60 p-4 text-xs leading-relaxed text-deep-muted">
              <span className="font-semibold text-deep">Alqoritm:</span> öncə <span className="text-urgent font-semibold">təcili</span>, sonra{" "}
              <span className="text-honor font-semibold">qazi/veteran</span>, sonra{" "}
              <span className="font-semibold text-sea-800">standart</span>; eyni səviyyədə isə əvvəl qeydiyyat vaxtı.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
