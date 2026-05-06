import Image from "next/image";

type LandingLogoProps = {
  className?: string;
};

export default function LandingLogo({ className }: LandingLogoProps) {
  return (
    <Image
      className={className}
      src="/images/landing/landing-kis-logo.png"
      alt="Landing logo"
      width={120}
      height={120}
    />
  );
}
