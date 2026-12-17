import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Write from "./pages/Write";
import Feed from "./pages/Feed";
import Post from "./pages/Post";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import AboutPage from "./pages/AboutPage";
import TeamPage from "./pages/TeamPage";
import PodcastPage from "./pages/PodcastPage";
import FaqPage from "./pages/FaqPage";
import AdminSubmissions from "./pages/admin/AdminSubmissions";
import AdminTeam from "./pages/admin/AdminTeam";
import AdminPodcast from "./pages/admin/AdminPodcast";
import AdminTestimonials from "./pages/admin/AdminTestimonials";
import AdminLogin from "./pages/AdminLogin";
import DigestPage from "./pages/DigestPage";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminCalendar from "./pages/admin/AdminCalendar";
import AdminMembers from "./pages/admin/AdminMembers";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
  <HelmetProvider>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange={false}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/podcast" element={<PodcastPage />} />
                <Route path="/faq" element={<FaqPage />} />
                
                {/* Published archive read paths */}
                <Route path="/feed" element={<Feed />} />
                <Route path="/digest" element={<DigestPage />} />
                <Route path="/digest/:period" element={<DigestPage />} />
                <Route path="/post/:id" element={<Post />} />
                <Route path="/author/:id" element={<Profile />} />
                
                {/* Authenticated user routes */}
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/write" 
                  element={
                    <ProtectedRoute>
                      <Write />
                    </ProtectedRoute>
                  } 
                />

                {/* Editor & Admin moderation routes */}
                <Route 
                  path="/admin/submissions" 
                  element={
                    <ProtectedRoute allowedRoles={['EDITOR', 'ADMIN']}>
                      <AdminSubmissions />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/analytics" 
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminAnalytics />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/calendar" 
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminCalendar />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/members" 
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminMembers />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/team" 
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminTeam />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/podcast" 
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminPodcast />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/testimonials" 
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminTestimonials />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Fallback path */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </HelmetProvider>
  );
};

export default App;
