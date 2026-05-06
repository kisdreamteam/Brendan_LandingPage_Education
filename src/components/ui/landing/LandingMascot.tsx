import Image from "next/image";

type LandingMascotProps = {
  className?: string;
};

export default function LandingMascot({ className }: LandingMascotProps) {
  return (
    <Image
      className={className}
      src="/images/landing/landing-mascot.png"
      alt="Landing mascot"
      width={240}
      height={240}
    />
  );
}
