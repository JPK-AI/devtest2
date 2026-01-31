import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FAQ() {
    return (
        <section id="faq" className="py-24">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground">
                        Everything you need to know about the product and billing.
                    </p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Is this template free to use?</AccordionTrigger>
                        <AccordionContent>
                            Yes, the starter version is completely free for personal and commercial projects.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Can I use this for client projects?</AccordionTrigger>
                        <AccordionContent>
                            Absolutely! You can use this template for as many client projects as you like with the Pro license.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>What technologies were used?</AccordionTrigger>
                        <AccordionContent>
                            This template is built with Next.js 14+, Tailwind CSS, Shadcn UI, and TypeScript.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>Do you offer technical support?</AccordionTrigger>
                        <AccordionContent>
                            Yes, we offer priority support for Pro and Enterprise customers via email and Discord.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
    );
}
