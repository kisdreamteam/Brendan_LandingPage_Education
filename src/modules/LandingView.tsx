import FeatureList from "@/components/ui/landing/FeatureList";
import HeroTitle from "@/components/ui/landing/HeroTitle";
import LandingHeader from "@/components/ui/landing/LandingHeader";
import LandingMascot from "@/components/ui/landing/LandingMascot";
import LandingNavLink from "@/components/ui/landing/LandingNavLink";

export default function LandingView() {
  return( 
    <div className="flex flex-col min-h-screen w-full">
      <LandingHeader>
        <LandingNavLink href="/">login</LandingNavLink>
        <LandingNavLink href="/">signup</LandingNavLink>
      </LandingHeader>
      <main>
        <h2>Welcome to the Landingpage</h2>
      </main>
      {/* <LandingMain= "className="flex-1">
        <h2>Welcome to the Landingpage</h2>
      </LandingMain> */}
    </div>
  );
}
