import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/Dashboard";
import LinksPage from "./pages/dashboard/LinksPage";
import FilesPage from "./pages/dashboard/FilesPage";
import PagesPage from "./pages/dashboard/PagesPage";
import QRCodesPage from "./pages/dashboard/QRCodesPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";
import EarningsPage from "./pages/dashboard/EarningsPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import PageBuilderPage from "./pages/dashboard/PageBuilderPage";
import PublicBioPage from "./pages/public/PublicBioPage";
import PublicFilePage from "./pages/public/PublicFilePage";
import RedirectPage from "./pages/public/RedirectPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="links" element={<LinksPage />} />
              <Route path="files" element={<FilesPage />} />
              <Route path="pages" element={<PagesPage />} />
              <Route path="qr-codes" element={<QRCodesPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="earnings" element={<EarningsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="builder" element={<PageBuilderPage />} />
            </Route>
            {/* Public pages */}
            <Route path="/p/:slug" element={<PublicBioPage />} />
            <Route path="/f/:code" element={<PublicFilePage />} />
            {/* Short link redirect - must be last to catch slugs */}
            <Route path="/r/:slug" element={<RedirectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
