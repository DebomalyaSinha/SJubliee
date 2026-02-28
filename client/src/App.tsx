import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AnimatePresence } from "framer-motion";

// Components
import { FloatingHearts } from "@/components/FloatingHearts";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";

// Pages
import Landing from "@/pages/Landing";
import Story from "@/pages/Story";
import Memories from "@/pages/Memories";
import Surprise from "@/pages/Surprise";
import FinalNote from "@/pages/FinalNote";
import NotFound from "@/pages/not-found";
import { MusicPlayer } from "./components/MusicPlayer";
import { AudioProvider } from "@/hooks/use-audio";

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Switch location={location}>
        <Route path="/">
          <PageTransition>
            <Landing />
          </PageTransition>
        </Route>
        <Route path="/story">
          <PageTransition>
            <Story />
          </PageTransition>
        </Route>
        <Route path="/memories">
          <PageTransition>
            <Memories />
          </PageTransition>
        </Route>
        <Route path="/surprise">
          <PageTransition>
            <Surprise />
          </PageTransition>
        </Route>
        <Route path="/final">
          <PageTransition>
            <FinalNote />
          </PageTransition>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AudioProvider>
        <div
          className="relative min-h-screen overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #fdf6e3 0%, #f5e6c8 50%, #ede0c4 100%)",
          }}
        >
          <Navigation />
          <AnimatedRoutes />
          <MusicPlayer />
          <Toaster />
        </div>
      </AudioProvider>
    </QueryClientProvider>
  );
}

export default App;
