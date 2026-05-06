import Image from "next/image";

type LandingLogoProps = {
  className?: string;
};

export default function LandingLogo({ className }: LandingLogoProps) {
  return (
    <div className="absolute -bottom-28 right-12">
      <Image
        className={className}
        src="/images/landing/landing-kis-logo.png"
        alt="Landing logo"
        width={200}
        height={200} 
      />
    </div>    
  );
}
