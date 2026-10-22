import { site, PARENT_PORTAL_URL, teamStore } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="font-display text-xl text-bone">{site.name}</div>
          <div className="mt-2 text-sm text-stone-500">{site.address}</div>
        </div>

        {/* flex-wrap: on one line this row ran 38px past a 320px screen. */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-stone-400">
          <a href={PARENT_PORTAL_URL} target="_blank" rel="noreferrer" className="hover:text-bone transition-colors">
            Parent Portal
          </a>
          <a href={teamStore.href} target="_blank" rel="noreferrer" className="hover:text-bone transition-colors">
            {teamStore.label}
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-bone transition-colors">
            Instagram
          </a>
          <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-bone transition-colors">
            Facebook
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-bone transition-colors">
            Email
          </a>
          <a href={site.phoneHref} className="hover:text-bone transition-colors">
            {site.phone}
          </a>
        </div>

        <div className="text-xs text-stone-600">
          © {year} {site.name}
        </div>
      </div>
    </footer>
  );
}
