import { Link } from "@/i18n/routing";
import { LayoutDashboard, Settings, FileText, BarChart2, Users, Folder, Command, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";

const menuItems = [
    { name: "Menu 1", icon: Folder, href: "/dashboard/menu-1" },
    { name: "Menu 2", icon: BarChart2, href: "/dashboard/menu-2" },
    { name: "Menu 3", icon: Users, href: "/dashboard/menu-3" },
    { name: "Menu 4", icon: FileText, href: "/dashboard/menu-4" },
];

export function Sidebar() {
    return (
        <div className="w-64 border-r border-border bg-card flex flex-col h-screen sticky top-0">
            <Link href="/" className="p-6 border-b border-border flex items-center gap-2 hover:bg-muted/50 transition-colors">
                <div className="h-8 w-8 bg-cobalt rounded-lg flex items-center justify-center">
                    <Command className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold tracking-tighter text-lg">Sidebar</span>
            </Link>

            <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                <div className="mb-4 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Main
                </div>
                <Button
                    variant="ghost"
                    asChild
                    className="w-full justify-start gap-3 text-foreground bg-muted/50 mb-4"
                >
                    <Link href="/dashboard">
                        <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />
                        Dashboard
                    </Link>
                </Button>

                <div className="mb-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-6">
                    Applications
                </div>
                {menuItems.map((item) => (
                    <Button
                        key={item.name}
                        variant="ghost"
                        asChild
                        className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                    >
                        <Link href={item.href}>
                            <item.icon className="h-4 w-4" strokeWidth={1.5} />
                            {item.name}
                        </Link>
                    </Button>
                ))}
            </div>

            <div className="p-4 border-t border-border mt-auto space-y-1">
                <Button variant="ghost" asChild className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all">
                    <Link href="/admin">
                        <Shield className="h-4 w-4" strokeWidth={1.5} />
                        Admin
                    </Link>
                </Button>
                <Button variant="ghost" asChild className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all">
                    <Link href="/dashboard/settings">
                        <Settings className="h-4 w-4" strokeWidth={1.5} />
                        Settings
                    </Link>
                </Button>
            </div>
        </div>
    )
}
