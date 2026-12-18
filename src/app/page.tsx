import { Access } from "@/components/sections/access";
import { Applications } from "@/components/sections/applications";
import { Capabilities } from "@/components/sections/capabilities";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Honesty } from "@/components/sections/honesty";
import { Problem } from "@/components/sections/problem";
import { Workflow } from "@/components/sections/workflow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Capabilities />
      <Workflow />
      <Applications />
      <Honesty />
      <Access />
      <Faq />
      <ClosingCta />
    </>
  );
}
