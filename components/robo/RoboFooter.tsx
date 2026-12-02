import Link from "next/link";
import { robo } from "@/content/robo";
import { BrandLogo } from "../brand/BrandLogo";
import { WhatsAppLink } from "./WhatsAppLink";

export function RoboFooter() {
  return (
    // Room at the bottom for the phone bar below and for the agent mascot resting in the
    // corner (raised above that bar on phones), so neither covers the links.
    <footer className="border-t border-border pb-32 sm:pb-16">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <BrandLogo className="text-text" />
          <p>{robo.footer}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6">
          <Link href="/robo-de-ofertas/ajuda" className="py-2 transition-colors hover:text-text">
            Central de ajuda
          </Link>
          <Link href="/" className="py-2 transition-colors hover:text-text">
            {robo.backHome}
          </Link>
        </div>
      </div>
      {/* Bottom bar on phones, where the header button is hidden; the footer leaves room for it.
          It lives inside the footer so it stays within a landmark. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/90 p-3 backdrop-blur-md sm:hidden">
        <WhatsAppLink draft={robo.draft} className="btn btn-solid w-full">
          {robo.cta}
        </WhatsAppLink>
      </div>
    </footer>
  );
}
