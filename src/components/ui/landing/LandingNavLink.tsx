import Link from "next/link";
import type { ReactNode } from "react";

type LandingNavLinkProps = {
  href: string;
  children: ReactNode;
};

export default function LandingNavLink({ href, children }: LandingNavLinkProps) {
  return (
    <Link 
      href={href}
      className="text-blue-600 hover:text-blue-800 font-bold"
    >
      {children}</Link>
  );
}
