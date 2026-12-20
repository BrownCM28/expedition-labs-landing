import { SiteHeader } from "@/components/SiteHeader";
import {
  BuildRules,
  Engineering,
  Hero,
  RecordsHome,
  Sectors,
  SiteFooter,
  Why,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Sectors />
        <Why />
        <BuildRules />
        <RecordsHome />
        <Engineering />
      </main>
      <SiteFooter />
    </>
  );
}
