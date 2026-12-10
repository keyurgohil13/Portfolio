import Image from "next/image";
import { site } from "@/data/site";
import { social } from "@/data/social";

export function Footer() {
  return (
    <footer className="relative z-[2] border-t border-line pb-7 pt-12">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-10 pb-9">
          <div className="flex items-center gap-3">
            <Image src="/logo/logo-mark.png" alt="Keyur Gohil logo" width={40} height={40} className="h-10 w-10 object-contain" />
            <div>
              <p className="font-display text-lg font-semibold">{site.name}</p>
              <p className="mt-1 text-[13px] text-dim">{site.role}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-16">
            <nav aria-label="Footer">
              <p className="mb-4 text-xs tracking-[0.06em] text-dim">NAVIGATE</p>
              {site.nav.map((n) => (
                <a key={n.href} href={n.href} className="mb-3 block text-[14.5px] text-dim transition-colors hover:text-accent">{n.label}</a>
              ))}
            </nav>
            <div>
              <p className="mb-4 text-xs tracking-[0.06em] text-dim">SOCIAL</p>
              {social.map((s) => (
                <a key={s.name} href={s.href} className="mb-3 block text-[14.5px] text-dim transition-colors hover:text-accent">{s.name}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3.5 border-t border-line pt-6 text-[12.5px] text-dim">
          <span>© 2026 Keyur Gohil. All rights reserved.</span>
          <span>Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
