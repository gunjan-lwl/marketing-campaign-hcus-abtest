import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Cambridge from "./pages/Cambridge.tsx";
import HcusAbTest from "./pages/HcusAbTest.tsx";
import CambridgeAbTest from "./pages/CambridgeAbTest.tsx";
import JesusCollegePremedAbTest from "./pages/JesusCollegePremedAbTest.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HcusAbTest />} />
          <Route path="/cambridge" element={<Cambridge />} />
          <Route path="/hcus-abtest" element={<HcusAbTest />} />
          <Route path="/cambridge-abtest" element={<CambridgeAbTest />} />
          <Route path="/jesus-premed-abtest" element={<JesusCollegePremedAbTest />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
