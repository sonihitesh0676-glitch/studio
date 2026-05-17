"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";
import { Smartphone, Globe2, Shield, Download, QrCode } from "lucide-react";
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
            <div className="bubble-icon p-2">
              <Globe2 className="h-4 w-4 text-primary" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-white">
              GLOBO<span className="text-primary">RATE</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
             <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
             <p className="text-muted-foreground text-[9px] font-black uppercase tracking-[0.4em]">
               Pro Terminal Edition
             </p>
          </div>
        </div>

        <MobileAccessDialog trigger={
          <Button variant="ghost" size="icon" className="bubble-btn h-12 w-12 text-muted-foreground hover:text-primary">
            <Smartphone className="h-5 w-5" />
          </Button>
        } />
      </header>

      <div className="w-full max-w-md relative">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/5 blur-[100px] rounded-full -z-10" />
        <CurrencyCalculator />
        
        <div className="mt-8 px-4 animate-in fade-in duration-1000 slide-in-from-bottom-4" style={{ animationDelay: '0.5s' }}>
          <MobileAccessDialog trigger={
            <Button variant="outline" className="w-full rounded-full border-white/5 bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] py-8 hover:bg-white/10 hover:text-primary transition-all gap-4 ios-shadow">
              <Smartphone className="h-5 w-5" />
              Access Professional Terminal Mobile
            </Button>
          } />
        </div>
      </div>
      
      <footer className="mt-16 w-full max-w-md px-6 animate-in fade-in duration-1000" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-center justify-between border-t border-white/10 pt-8">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black text-slate-700 uppercase tracking-[0.4em]">Vault ID: GR-PRO-2025</span>
            <span className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-widest">
              © GloboRate {year || "2025"}
            </span>
          </div>
          <div className="flex gap-6">
            <Shield className="h-4 w-4 text-slate-700 hover:text-primary transition-colors cursor-pointer" />
            <Globe2 className="h-4 w-4 text-slate-700 hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </main>
  );
}

function MobileAccessDialog({ trigger }: { trigger: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="bg-black/95 backdrop-blur-3xl border-white/10 rounded-[3.5rem] max-w-[95vw] sm:max-w-md ios-shadow">
        <DialogHeader className="pt-4">
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-3">
            <div className="bubble-icon p-3">
              <Download className="h-6 w-6 text-primary" />
            </div>
            Mobile Access
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-8 py-6">
          <div className="flex flex-col items-center gap-6 p-6 rounded-[2.5rem] bg-white/[0.03] border border-white/10">
             <div className="bg-white p-4 rounded-3xl">
                <QrCode className="h-32 w-32 text-black" />
             </div>
             <p className="text-center text-xs text-slate-400 font-medium">
               Scan to open the professional terminal instantly.
             </p>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] pl-2">Quick Install (PWA)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-2">iOS / Safari</p>
                  <p className="text-[11px] text-slate-400">Share &gt; Add to Home Screen</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-2">Android / Chrome</p>
                  <p className="text-[11px] text-slate-400">Menu &gt; Install App</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}