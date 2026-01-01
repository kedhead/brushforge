import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Palette, Book, PlusCircle } from "lucide-react";
import logo from "@assets/paintpile-logo-main_1767279641751.png";

export function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Gallery", href: "/" },
    { icon: Palette, label: "Paints", href: "/paints" },
    { icon: PlusCircle, label: "New", href: "/new", primary: true },
    { icon: Book, label: "Journal", href: "/journal" },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-sidebar border-t border-sidebar-border z-50 pb-4 pt-1">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1",
                location === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.primary ? (
                <div className="bg-primary text-primary-foreground p-3 rounded-full -mt-8 shadow-lg border-4 border-background shadow-primary/20">
                  <item.icon className="w-6 h-6" />
                </div>
              ) : (
                <>
                  <item.icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </>
              )}
            </a>
          </Link>
        ))}
      </div>
    </nav>
  );
}
