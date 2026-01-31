export function Benefits() {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                            Stop wasting time on <br />
                            <span className="text-muted-foreground">boilerplate code.</span>
                        </h2>
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-lg">
                                    ❌
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">The Old Way</h3>
                                    <p className="text-muted-foreground">Spending weeks setting up authentication, database connections, and basic UI components before writing a single line of business logic.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center font-bold text-lg">
                                    ✅
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">The New Way</h3>
                                    <p className="text-muted-foreground">Start immediately with a production-ready foundation. Focus on what makes your product unique and ship 10x faster.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative aspect-square md:aspect-auto md:h-[600px] bg-muted rounded-2xl overflow-hidden border">
                        {/* Visual showing chaos vs order or code comparison */}
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            Comparison Visual Placeholder
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
