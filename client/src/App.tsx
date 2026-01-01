import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { AppLayout } from "@/components/layout/AppLayout";
import { Dashboard } from "@/pages/Dashboard";
import { ProjectDetail } from "@/pages/ProjectDetail";
import { NewProject } from "@/pages/NewProject";
import { PaintLibrary } from "@/pages/PaintLibrary";
import { Journal } from "@/pages/Journal";

function Router() {
  return (
    <Switch>
      <Route path="/new" component={NewProject} />
      <Route path="/" component={() => <AppLayout><Dashboard /></AppLayout>} />
      <Route path="/paints" component={() => <AppLayout><PaintLibrary /></AppLayout>} />
      <Route path="/journal" component={() => <AppLayout><Journal /></AppLayout>} />
      <Route path="/project/:id" component={() => <AppLayout><ProjectDetail /></AppLayout>} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
