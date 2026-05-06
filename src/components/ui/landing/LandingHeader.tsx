import type { ReactNode } from "react";
import LandingLogo from "@/components/ui/landing/LandingLogo";

type LandingHeaderProps = {
  children?: ReactNode;
};

export default function LandingHeader({ children }: LandingHeaderProps) {
  return (
    <header className="w-full h-30 bg-brand-purple relative">
      <div className="flex absolute bottom-3 right-2 mr-90 items-center gap-4">
        {children}
      </div>
      <LandingLogo/>
    </header>
  );
}
