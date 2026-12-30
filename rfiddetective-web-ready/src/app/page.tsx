import { Hero } from "@/components/Hero";
import { CardIdentification } from "@/components/CardIdentification";
import { HardwareExplodedView } from "@/components/HardwareExplodedView";
import { DualFrequency } from "@/components/DualFrequency";
import { MobileApp } from "@/components/MobileApp";
import { Editions } from "@/components/Editions";
import { WhatsInBox } from "@/components/WhatsInBox";
import { Purchase } from "@/components/Purchase";

export default function Home() {
  return (
    <>
      <Hero />
      <CardIdentification />
      <HardwareExplodedView />
      <DualFrequency />
      <MobileApp />
      <Editions />
      <WhatsInBox />
      <Purchase />
    </>
  );
}
