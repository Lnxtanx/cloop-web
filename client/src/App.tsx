import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Website } from "@/pages/Website";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Website} />
      <Route path="/privacy" component={() => <div className="p-10"><h1>Privacy Policy</h1><p>Your privacy is important to us.</p></div>} />
      <Route path="/terms" component={() => <div className="p-10"><h1>Terms & Conditions</h1><p>By using our app, you agree to these terms.</p></div>} />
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
