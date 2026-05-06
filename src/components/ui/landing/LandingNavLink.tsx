import Link from "next/link";
import type { ReactNode } from "react";

type LandingNavLinkProps = {
  href: string;
  children: ReactNode;
};

export default function LandingNavLink({ href, children }: LandingNavLinkProps) {
  return <Link href={href}>{children}</Link>;
}
