import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PageNotFound from "./lib/PageNotFound";

import SiteLayout from "./components/layout/SiteLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Buyers from "./pages/Buyers";
import Sellers from "./pages/Sellers";
import Process from "./pages/Process";
import TradeResponsibilities from "./pages/TradeResponsibilities";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Resources from "./pages/Resources";
import BuyerResources from "./pages/resources/BuyerResources";
import SellerResources from "./pages/resources/SellerResources";
import BuyerChecklist from "./pages/resources/BuyerChecklist";
import BuyerResponsibilities from "./pages/resources/BuyerResponsibilities";
import BuyerFacilitationOverview from "./pages/resources/BuyerFacilitationOverview";
import BuyerRequiredInfo from "./pages/resources/BuyerRequiredInfo";
import SellerChecklist from "./pages/resources/SellerChecklist";
import SellerResponsibilities from "./pages/resources/SellerResponsibilities";
import ExportReadiness from "./pages/resources/ExportReadiness";
import IntroductionProcess from "./pages/resources/IntroductionProcess";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/buyers" element={<Buyers />} />
        <Route path="/sellers" element={<Sellers />} />
        <Route path="/process" element={<Process />} />
        <Route
          path="/trade-responsibilities"
          element={<TradeResponsibilities />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/buyers" element={<BuyerResources />} />
        <Route path="/resources/sellers" element={<SellerResources />} />
        <Route
          path="/resources/buyers/checklist"
          element={<BuyerChecklist />}
        />
        <Route
          path="/resources/buyers/responsibilities"
          element={<BuyerResponsibilities />}
        />
        <Route
          path="/resources/buyers/facilitation-overview"
          element={<BuyerFacilitationOverview />}
        />
        <Route
          path="/resources/buyers/required-info"
          element={<BuyerRequiredInfo />}
        />
        <Route
          path="/resources/sellers/checklist"
          element={<SellerChecklist />}
        />
        <Route
          path="/resources/sellers/responsibilities"
          element={<SellerResponsibilities />}
        />
        <Route
          path="/resources/sellers/export-readiness"
          element={<ExportReadiness />}
        />
        <Route
          path="/resources/sellers/introduction-process"
          element={<IntroductionProcess />}
        />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
      <Toaster />
    </Router>
  );
}

export default App;