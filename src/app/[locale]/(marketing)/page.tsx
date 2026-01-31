import { Hero } from "@/components/landing/hero";
import { Logos } from "@/components/landing/logos";
import { Benefits } from "@/components/landing/benefits";
import { Features } from "@/components/landing/features";
import { InteractiveDemo } from "@/components/landing/interactive-demo";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { CallToAction } from "@/components/landing/cta";

export default function MarketingPage() {
    return (
        <>
            <Hero />
            <Logos />
            <Benefits />
            <Features />
            <InteractiveDemo />
            <Testimonials />
            <Pricing />
            <FAQ />
            <CallToAction />
        </>
    );
}
