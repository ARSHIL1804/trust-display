import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/landing";
// import ProtectedRoute from "./auth/ProtectedRouter";
import Login from "./pages/login";
import Signup from "./pages/signup";
import queryClient from "./queryClient";
import { Toaster } from "@/components/ui/sonner";
import ProtectedRoute from "./auth/ProtectedRouter";
import { AuthProvider } from "./contexts/AuthContext";
import DashboardHome from "./pages/(main)/dashboard/dashboard";
import { AppLayout } from "./pages/(main)/layout";
import { ProjectLayout } from "./pages/(project)/layout";
import Testimonials from "./pages/(project)/testimonials/testimonials";
import AddTestimonials from "./pages/(project)/testimonials/add-testimonials";
import EditTestimonial from "./pages/(project)/testimonials/edit-testimonial";
import ExportIndividual from "./pages/(project)/testimonials/export-individual";
import Widgets from "./pages/(project)/widgets/widgets";
import AddWidget from "./pages/(project)/widgets/add-widget";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Toaster />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/app"
              element={<ProtectedRoute Component={AppLayout} />}
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DashboardHome />} />
            </Route>
            <Route
              path="/:projectId"
              element={<ProtectedRoute Component={ProjectLayout} />}
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DashboardHome />} />
              <Route path="testimonials">
                <Route index element={<Testimonials />} />
                <Route path="add" element={<AddTestimonials />} />
                <Route path="edit" element={<EditTestimonial />} />
                <Route path="export" element={<ExportIndividual />} />
              </Route>

              <Route path="widgets">
                <Route index element={<Widgets />} />
                <Route path="add" element={<AddWidget />} />
                <Route path="export" element={<ExportIndividual />} />
              </Route>
              {/* <Route path="forms">
                <Route index element={<Forms />} />
                <Route path="edit" element={<CreateTestimonials />} />
              </Route> */}
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;