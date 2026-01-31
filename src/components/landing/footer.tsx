
export function Footer() {
    return (
        <footer className="py-12 border-t bg-muted/20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h3 className="font-bold mb-4">Product</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-foreground cursor-pointer">Features</li>
                            <li className="hover:text-foreground cursor-pointer">Pricing</li>
                            <li className="hover:text-foreground cursor-pointer">Changelog</li>
                            <li className="hover:text-foreground cursor-pointer">Documentation</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-foreground cursor-pointer">About</li>
                            <li className="hover:text-foreground cursor-pointer">Blog</li>
                            <li className="hover:text-foreground cursor-pointer">Careers</li>
                            <li className="hover:text-foreground cursor-pointer">Contact</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-foreground cursor-pointer">Privacy Policy</li>
                            <li className="hover:text-foreground cursor-pointer">Terms of Service</li>
                            <li className="hover:text-foreground cursor-pointer">Cookie Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Social</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-foreground cursor-pointer">Twitter</li>
                            <li className="hover:text-foreground cursor-pointer">GitHub</li>
                            <li className="hover:text-foreground cursor-pointer">Discord</li>
                            <li className="hover:text-foreground cursor-pointer">LinkedIn</li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} DigiLabs Next.js Template. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
