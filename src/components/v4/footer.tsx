import { Logo } from "@/components/ui/logo";

export function V4Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 text-sm text-[#78809a] sm:px-8 md:flex-row md:items-start md:justify-between lg:px-12">
        <div className="flex flex-col gap-2">
          <Logo className="text-[#172033]" />
          <p>Discover. Connect. Grow.</p>
        </div>
        <p className="max-w-md text-[12.5px] leading-relaxed">
          People, businesses, ratings and reviews on this page are illustrative. Photos from Pexels and Unsplash.
        </p>
        <p>© 2026 Nexora</p>
      </div>
    </footer>
  );
}
