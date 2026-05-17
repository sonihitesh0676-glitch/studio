"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";
import { Info, Smartphone, X, Shield, Globe2 } from "lucide-react";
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
    <main className="min-h-screen bg-black flex flex-col items-center py-12 px-4 selection:bg-primary/30">
      <header className="w-full max-w-md mb-12 flex items-center justify-between px-4 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="text-left space-y-1">
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-primary" />
            <h1 className="text-3xl font-black tracking-tighter text-white">
              GLOBO<span className="text-primary">RATE</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
             <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
             <p className="text-muted-foreground text-[9px] font-black uppercase tracking-[0.4em]">
               Professional Grade Terminal
             </p>
          </div>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 text-muted-foreground hover:text-primary hover:bg-white/10 transition-all">
              <Smartphone className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card/95 backdrop-blur-2xl border-white/5 rounded-[3.5rem] max-w-[90vw] sm:max-w-md ios-shadow">
            <DialogHeader className="pt-4">
              <DialogTitle className="text-2xl font-black text-white flex items-center gap-3">
                <div className="p-2 rounded-2xl bg-primary/10">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                Add to Device
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-8 py-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Apple Ecosystem</h4>
                </div>
                <ol className="text-sm text-white/60 space-y-3 pl-2">
                  <li className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">1</span>
                    Open in <span className="text-white font-bold">Safari Browser</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">2</span>
                    Tap <span className="text-white font-bold">Share</span> at the bottom
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">3</span>
                    Select <span className="text-white font-bold">Add to Home Screen</span>
                  </li>
                </ol>
              </div>
              <div className="space-y-4 border-t border-white/5 pt-8">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Android Platform</h4>
                </div>
                <ol className="text-sm text-white/60 space-y-3 pl-2">
                  <li className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">1</span>
                    Open in <span className="text-white font-bold">Chrome Browser</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">2</span>
                    Tap the <span className="text-white font-bold">Menu Icon</span> (⋮)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">3</span>
                    Select <span className="text-white font-bold">Install App</span>
                  </li>
                </ol>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <div className="w-full max-w-md relative">
        {/* Subtle background glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/10 blur-[100px] rounded-full -z-10" />
        <CurrencyCalculator />
      </div>
      
      <footer className="mt-16 w-full max-w-md px-6 animate-in fade-in duration-1000" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-center justify-between border-t border-white/5 pt-8">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em]">Vault ID: GR-PRO-2025</span>
            <span className="text-[10px] font-medium text-muted-foreground/30 uppercase tracking-widest">
              © GloboRate {year || "...."}
            </span>
          </div>
          <div className="flex gap-6">
            <Shield className="h-4 w-4 text-muted-foreground/20 hover:text-primary transition-colors cursor-pointer" />
            <Globe2 className="h-4 w-4 text-muted-foreground/20 hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </main>
  );
}