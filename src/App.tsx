import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/contexts/cart-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Landing from "@/pages/landing";
import EcoMarket from "@/pages/ecomarket";
import MaterialDetail from "@/pages/material-detail";
import EcoCrafts from "@/pages/ecocrafts";
import CraftDetail from "@/pages/craft-detail";
import Cart from "@/pages/cart";
import EcoReels from "@/pages/ecoreels";
import VideoPlayer from "@/pages/video-player";
import Profile from "@/pages/profile";
import AddMaterial from "@/pages/add-material";
import AddCraft from "@/pages/add-craft";
import UploadVideo from "@/pages/upload-video";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  const isLandingPage = location === "/";
  const isVideoPlayer = location.startsWith("/ecoreels/watch");

  return (
    <div className="flex flex-col min-h-screen">
      {!isLandingPage && !isVideoPlayer && <Navbar />}
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/ecomarket" component={EcoMarket} />
          <Route path="/ecomarket/add" component={AddMaterial} />
          <Route path="/ecomarket/:id" component={MaterialDetail} />
          <Route path="/ecocrafts" component={EcoCrafts} />
          <Route path="/ecocrafts/add" component={AddCraft} />
          <Route path="/ecocrafts/:id" component={CraftDetail} />
          <Route path="/cart" component={Cart} />
          <Route path="/ecoreels" component={EcoReels} />
          <Route path="/ecoreels/watch" component={VideoPlayer} />
          <Route path="/ecoreels/upload" component={UploadVideo} />
          <Route path="/profile" component={Profile} />
          <Route component={NotFound} />
        </Switch>
      </main>
      {!isLandingPage && !isVideoPlayer && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <CartProvider>
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
