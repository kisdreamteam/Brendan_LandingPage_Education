import type { ReactNode } from "react";

type LandingHeaderProps = {
  children?: ReactNode;
};

export default function LandingHeader({ children }: LandingHeaderProps) {
  return <header>{children}</header>;
}
