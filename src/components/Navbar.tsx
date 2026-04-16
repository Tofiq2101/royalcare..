import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "Haqqımızda" },
  { href: "#doctors", label: "Həkimlər" },
  { href: "#queue", label: "Növbə Götür" },
  { href: "#contact", label: "Əlaqə" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 shadow-glass backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-deep text-sm font-semibold text-white shadow-lift transition group-hover:scale-[1.02]">
            RC
          </span>
          <span className="text-lg font-semibold tracking-tight text-deep">RoyalCore</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-deep-muted transition hover:bg-sea-50 hover:text-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+994703920232"
            className="inline-flex items-center gap-2 rounded-full border border-sea-100 bg-white px-4 py-2 text-sm font-medium text-deep shadow-sm transition hover:border-sea-200"
          >
            <Phone className="h-4 w-4 text-sea-600" strokeWidth={2} />
            +994 70 392 02 32
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-sea-100 bg-white text-deep md:hidden"
          aria-label="Menyu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-sea-100 bg-white/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-3 text-base font-medium text-deep hover:bg-sea-50"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+994703920232"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-deep px-4 py-3 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Zəng et
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
