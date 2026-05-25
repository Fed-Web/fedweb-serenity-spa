import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Bento } from '@/components/sections/Bento';
import { Services } from '@/components/sections/Services';
import { Pricing } from '@/components/sections/Pricing';
import { FloatingBookingCTA } from '@/components/floating/FloatingBookingCTA';
import { services } from '@/lib/data/services';
import { pricingTiers } from '@/lib/data/pricing';

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative pt-[68px]">
        <Bento />
        <Services services={services} />
        <Pricing tiers={pricingTiers} />
      </main>
      <Footer />
      <FloatingBookingCTA />
    </>
  );
}
