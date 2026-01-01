import { PAINTS } from "@/lib/constants";
import { PaintSwatch } from "@/components/ui/PaintSwatch";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function PaintLibrary() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-display font-bold mb-2">Paint Library</h1>
        <p className="text-muted-foreground mb-8">Your collection of colors and recipes.</p>

        <div className="relative mb-8 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search paints..." className="pl-10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PAINTS.map((paint) => (
                <div key={paint.id} className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors">
                    <PaintSwatch paint={paint} size="lg" />
                    <div>
                        <h3 className="font-bold">{paint.name}</h3>
                        <p className="text-xs text-muted-foreground">{paint.brand} • {paint.type}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
