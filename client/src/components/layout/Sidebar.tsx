import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Palette, Book, Settings, PlusCircle } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Gallery", href: "/" },
    { icon: Palette, label: "Paint Library", href: "/paints" },
    { icon: Book, label: "Journal", href: "/journal" },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen border-r border-sidebar-border bg-sidebar text-sidebar-foreground fixed left-0 top-0 z-40">
      <div className="p-6">
        <h1 className="text-2xl font-display font-bold tracking-wider text-sidebar-primary flex items-center gap-2">
          <Palette className="w-6 h-6" />
          CITADEL
        </h1>
        <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">Painting Journal</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 group hover:bg-sidebar-accent/50",
                location === item.href
                  ? "bg-sidebar-accent text-sidebar-primary border-r-2 border-sidebar-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", location === item.href ? "text-sidebar-primary" : "text-muted-foreground group-hover:text-foreground")} />
              <span className="font-medium">{item.label}</span>
            </a>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Link href="/new">
          <a className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-3 px-4 rounded-md transition-all shadow-[0_0_15px_-3px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_20px_-3px_hsl(var(--primary)/0.5)]">
            <PlusCircle className="w-5 h-5" />
            New Project
          </a>
        </Link>
      </div>
    </aside>
  );
}
