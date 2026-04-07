import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BookingProvider } from "@/contexts/BookingContext";
import { AuthProvider } from "@/contexts/AuthContext";
import BookingModal from "@/components/BookingModal";
import Chatbot from "@/components/Chatbot/Chatbot";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PathologyPage from "./pages/PathologyPage";
import RadiologyPage from "./pages/RadiologyPage";
import CardiacPage from "./pages/CardiacPage";
import OPDPage from "./pages/OPDPage";
import LandingMriCt from "./pages/LandingMriCt";
import LandingLab from "./pages/LandingLab";
import LandingCardiac from "./pages/LandingCardiac";
import LandingOPD from "./pages/LandingOPD";
import OPDHome from "./pages/OPDHome";
import OPDSpecialties from "./pages/OPDSpecialties";
import OPDSpecialtyDetail from "./pages/OPDSpecialtyDetail";
import OPDDoctors from "./pages/OPDDoctors";
import OPDDoctorProfile from "./pages/OPDDoctorProfile";
import OPDAppointment from "./pages/OPDAppointment";
import ViewReport from "./pages/ViewReport";
import StaffLogin from "./pages/StaffLogin";
import PortalRedirect from "./pages/PortalRedirect";
import SalesDashboard from "./pages/SalesDashboard";
import ReceptionPanel from "./pages/ReceptionPanel";
import AdminDashboard from "./pages/AdminDashboard";
import AdminReports from "./pages/AdminReports";
import AdminTestPricing from "./pages/AdminTestPricing";
import HomeCollection from "./pages/HomeCollection";
import HealthAssessment from "./pages/HealthAssessment";
import LabTestSEO from "./pages/seo/LabTestSEO";
import ImagingSEO from "./pages/seo/ImagingSEO";
import OPDSEO from "./pages/seo/OPDSEO";
import PackageSEO from "./pages/seo/PackageSEO";
import PackagesIndex from "./pages/PackagesIndex";
import LabTestsIndex from "./pages/LabTestsIndex";
import DepartmentsIndex from "./pages/DepartmentsIndex";
import InsurancePartnersPage from "./pages/InsurancePartnersPage";
import GalleryPage from "./pages/GalleryPage";
import SehatProgram from "./pages/SehatProgram";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <BookingProvider>
          <Toaster />
          <Sonner />
          <BookingModal />
          <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/services/pathology" element={<PathologyPage />} />
              <Route path="/services/radiology" element={<RadiologyPage />} />
              <Route path="/services/cardiac" element={<CardiacPage />} />
              <Route path="/services/opd" element={<OPDPage />} />
              <Route path="/landing/mri-ct" element={<LandingMriCt />} />
              <Route path="/landing/lab" element={<LandingLab />} />
              <Route path="/landing/cardiac" element={<LandingCardiac />} />
              <Route path="/landing/opd" element={<LandingOPD />} />
              <Route path="/opd" element={<OPDHome />} />
              <Route path="/opd/specialties" element={<OPDSpecialties />} />
              <Route path="/opd/specialties/:slug" element={<OPDSpecialtyDetail />} />
              <Route path="/opd/doctors" element={<OPDDoctors />} />
              <Route path="/opd/doctors/:slug" element={<OPDDoctorProfile />} />
              <Route path="/opd/appointment" element={<OPDAppointment />} />
              <Route path="/view-report" element={<ViewReport />} />
              <Route path="/staff-login" element={<StaffLogin />} />
              <Route path="/portal" element={<PortalRedirect />} />
              <Route path="/portal/sales" element={<SalesDashboard />} />
              <Route path="/portal/reception" element={<ReceptionPanel />} />
              <Route path="/portal/admin" element={<AdminDashboard />} />
              <Route path="/portal/admin/reports" element={<AdminReports />} />
              <Route path="/portal/admin/test-pricing" element={<AdminTestPricing />} />
              <Route path="/home-collection" element={<HomeCollection />} />
              <Route path="/health-assessment" element={<HealthAssessment />} />
              <Route path="/tests/:slug" element={<LabTestSEO />} />
              <Route path="/imaging/:slug" element={<ImagingSEO />} />
              <Route path="/specialists/:slug" element={<OPDSEO />} />
              <Route path="/packages" element={<PackagesIndex />} />
              <Route path="/packages/:slug" element={<PackageSEO />} />
              <Route path="/lab-tests" element={<LabTestsIndex />} />
              <Route path="/departments" element={<DepartmentsIndex />} />
              <Route path="/insurance-partners" element={<InsurancePartnersPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/sehat-program" element={<SehatProgram />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Chatbot />
          </BrowserRouter>
        </BookingProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
