import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import WelcomePage from "@/pages/welcome";

// Student pages
import EventCalendar from "@/pages/student/event-calendar";
import MyEvents from "@/pages/student/my-events";
import Portfolio from "@/pages/student/portfolio";

// Organizer pages
import OrganizerEvents from "@/pages/organizer/organizer-events";
import CreateEvent from "@/pages/organizer/create-event";
import EventParticipants from "@/pages/organizer/event-participants";

// Admin pages
import AdminDashboard from "@/pages/admin/admin-dashboard";

function Router() {
  return (
    <Switch>
      {/* Welcome page */}
      <Route path="/" component={WelcomePage} />
      
      {/* Student routes */}
      <Route path="/student" component={EventCalendar} />
      <Route path="/student/my-events" component={MyEvents} />
      <Route path="/student/portfolio" component={Portfolio} />
      
      {/* Organizer routes */}
      <Route path="/organizer" component={OrganizerEvents} />
      <Route path="/organizer/create" component={CreateEvent} />
      <Route path="/organizer/events/:id/participants" component={EventParticipants} />
      
      {/* Admin routes */}
      <Route path="/admin" component={AdminDashboard} />
      
      {/* Fallback to 404 */}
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
