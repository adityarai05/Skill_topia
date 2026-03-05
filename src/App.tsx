import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RegistrationProvider } from "./contexts/RegistrationContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import Index from "./pages/Index";
import Competitions from "./pages/Competitions";
import CompetitionDetails from "./pages/CompetitionDetails";
import Workshops from "./pages/Workshops";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import EventCalendar from "./pages/EventCalendar";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RegistrationProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Auth Route (no layout) */}
            <Route path="/auth" element={<Auth />} />

            {/* Protected Routes (with layout) */}
            <Route
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<Index />} />
              <Route path="/competitions" element={<Competitions />} />
              <Route path="/competitions/:slug" element={<CompetitionDetails />} />
              <Route path="/workshops" element={<Workshops />} />
              <Route path="/register" element={<Register />} />
              <Route path="/register/:slug" element={<Register />} />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/calendar" element={<EventCalendar />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </RegistrationProvider>
  </QueryClientProvider>
);

export default App;
