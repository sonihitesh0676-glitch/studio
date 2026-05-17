"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";
import { Info, Smartphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="min-h-screen bg-black flex flex-col items-center py-10 px-4">
      <header className="w-full max-w-md mb-8 flex items-center justify-between px-2">
        <div className="text-left space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Globo<span className="text-primary">Rate</span>
          </h1>
          <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.3em]">
            Dark Edition Pro
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary">
              <Smartphone className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-white/5 rounded-[2.5rem] max-w-[90vw] sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-primary" />
                Install on Mobile
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">iOS (Safari)</h4>
                <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                  <li>Tap the <span className="text-white font-medium">Share</span> button at the bottom</li>
                  <li>Scroll down and tap <span className="text-white font-medium">"Add to Home Screen"</span></li>
                  <li>Tap <span className="text-primary font-bold">Add</span> to confirm</li>
                </ol>
              </div>
              <div className="space-y-3 border-t border-white/5 pt-6">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Android (Chrome)</h4>
                <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                  <li>Tap the <span className="text-white font-medium">Three Dots</span> (⋮) menu icon</li>
                  <li>Tap <span className="text-white font-medium">"Install app"</span> or "Add to Home Screen"</li>
                  <li>Follow the on-screen prompts</li>
                </ol>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <CurrencyCalculator />
      
      <footer className="mt-12 w-full max-w-md px-4">
        <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground/30 uppercase tracking-widest">
          <span>GloboRate {year || "...."}</span>
          <div className="flex gap-4">
            <span className="hover:text-primary transition-colors cursor-pointer">Support</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Privacy</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
