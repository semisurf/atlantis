import { AppLayout } from "@/components/app";
import { Cta, Faq, Hero, HowItWorks } from "@/components/pages/app/home";

export default function Home() {
  return (
    <AppLayout>
      <Hero />
      <HowItWorks />
      <Faq />
      <Cta />
    </AppLayout>
  );
}
