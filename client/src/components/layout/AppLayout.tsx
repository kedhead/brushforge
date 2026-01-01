import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex font-sans">
      <Sidebar />
      <main className="flex-1 lg:ml-64 pb-20 lg:pb-0 relative w-full overflow-x-hidden">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
