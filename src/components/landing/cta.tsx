import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
    return (
        <section className="py-24 bg-primary/5">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                    Ready to ship your next big idea?
                </h2>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                    Join thousands of developers building the future with our high-performance template.
                    Start for free today.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" className="h-12 px-8 rounded-full">
                        Get Started Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="lg" className="h-12 px-8 rounded-full">
                        Contact Sales
                    </Button>
                </div>
            </div>
        </section>
    );
}
