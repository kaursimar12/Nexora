import { Logo } from "@/components/ui/logo";

const links = [
  { href: "#story", label: "How it works" },
  { href: "#explore", label: "Who it's for" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-5 py-12 text-sm text-ink-3 sm:px-8 lg:px-12 md:flex-row md:items-center">
      <div className="flex flex-col gap-2">
        <Logo className="text-ink" />
        <p>Where people find services, and services find people.</p>
      </div>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p>© 2026 Nexora</p>
    </footer>
  );
}
