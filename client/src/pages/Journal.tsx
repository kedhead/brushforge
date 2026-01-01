import { Book } from "lucide-react";

export function Journal() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-10 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mb-6">
        <Book className="w-10 h-10 text-muted-foreground" />
      </div>
      <h1 className="text-3xl font-display font-bold mb-2">Painting Journal</h1>
      <p className="text-muted-foreground max-w-md">
        This feature is under construction. Soon you'll be able to view your painting streaks and daily logs here.
      </p>
    </div>
  );
}
