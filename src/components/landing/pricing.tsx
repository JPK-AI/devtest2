import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function Pricing() {
    return (
        <section id="pricing" className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
                    <p className="text-muted-foreground">
                        Choose the perfect plan for your needs. Always know what you&apos;ll pay.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Starter */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Starter</CardTitle>
                            <CardDescription>Perfect for side projects</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold mb-6">$0<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> 1 Project</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Community Support</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Basic Analytics</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">Get Started</Button>
                        </CardFooter>
                    </Card>

                    {/* Pro */}
                    <Card className="border-primary relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-bl-lg font-medium">
                            Popular
                        </div>
                        <CardHeader>
                            <CardTitle>Pro</CardTitle>
                            <CardDescription>For serious developers</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold mb-6">$29<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Unlimited Projects</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Priority Support</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Advanced Analytics</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Custom Domain</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Upgrade to Pro</Button>
                        </CardFooter>
                    </Card>

                    {/* Enterprise */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Enterprise</CardTitle>
                            <CardDescription>For large teams</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold mb-6">Custom</div>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> SSO Integration</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> Dedicated Account Manager</li>
                                <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-primary" /> SLA Guarantee</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">Contact Sales</Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    );
}
