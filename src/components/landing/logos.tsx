
export function Logos() {
    const logos = Array(6).fill("Logo");

    return (
        <section className="py-12 border-y bg-muted/30">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm font-medium text-muted-foreground mb-8">
                    TRUSTED BY INNOVATIVE TEAMS WORLDWIDE
                </p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
                    {logos.map((_, i) => (
                        <div key={i} className="h-8 flex items-center justify-center font-bold text-xl">
                            COMPANY {i + 1}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
