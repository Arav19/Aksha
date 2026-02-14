import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import TechRD from "@/pages/TechRD";
import SecurityDesign from "@/pages/SecurityDesign";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tech-rd" component={TechRD} />
      <Route path="/security-design" component={SecurityDesign} />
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
