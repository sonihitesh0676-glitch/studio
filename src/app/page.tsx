"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";
import { Smartphone, Globe2, Shield, Download, QrCode, Copy, Check } from "lucide-react";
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
    <main className="min-h-screen bg-black flex flex-col items-center py-0 px-0 selection:bg-primary/30">
      <header className="w-full max-w-md mb-8 flex items-center justify-between px-6 py-6 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="text-left space-y-1">
          <div className="flex items-center gap-2">
            <div className="bubble-icon p-1.5">
              <Globe2 className="h-4 w-4 text-primary" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-white">
              GLOBO<span className="text-primary">RATE</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
             <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
             <p className="text-[8px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
               Terminal v2.5
             </p>
          </div>
        </div>

        <MobileAccessDialog trigger={
          <Button variant="ghost" size="icon" className="bubble-btn h-11 w-11 text-muted-foreground hover:text-primary border-white/5">
            <Smartphone className="h-5 w-5" />
          </Button>
        } />
      </header>

      <div className="w-full max-w-md relative flex-1 flex flex-col px-0 sm:px-4">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/5 blur-[100px] rounded-full -z-10" />
        <CurrencyCalculator />
        
        <div className="mt-auto py-8 px-6 animate-in fade-in duration-1000 slide-in-from-bottom-4" style={{ animationDelay: '0.5s' }}>
          <MobileAccessDialog trigger={
            <Button variant="outline" className="w-full rounded-full border-white/5 bg-white/[0.02] text-[10px] font-black uppercase tracking-[0.2em] py-7 hover:bg-white/5 hover:text-primary transition-all gap-4 shadow-2xl backdrop-blur-sm">
              <Smartphone className="h-4 w-4" />
              Get App on Phone
            </Button>
          } />
        </div>
      </div>
      
      <footer className="w-full max-w-md px-8 pb-8 animate-in fade-in duration-1000" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-center justify-between border-t border-white/5 pt-6">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-black text-slate-800 uppercase tracking-[0.4em]">Vault: GR-PR-2025</span>
            <span className="text-[9px] font-medium text-muted-foreground/30 uppercase tracking-widest">
              © {year || "2025"} GloboRate
            </span>
          </div>
          <div className="flex gap-4">
            <Shield className="h-3.5 w-3.5 text-slate-800 hover:text-primary transition-colors cursor-pointer" />
            <Globe2 className="h-3.5 w-3.5 text-slate-800 hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </main>
  );
}

function MobileAccessDialog({ trigger }: { trigger: React.ReactNode }) {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="bg-black/95 backdrop-blur-3xl border-white/10 rounded-[3rem] max-w-[90vw] sm:max-w-md ios-shadow">
        <DialogHeader className="pt-2">
          <DialogTitle className="text-xl font-black text-white flex items-center gap-3">
            <div className="bubble-icon p-2">
              <Download className="h-5 w-5 text-primary" />
            </div>
            Mobile Sync
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-3">
             <h4 className="text-[9px] font-black text-primary uppercase tracking-[0.3em] pl-1">Preview Terminal Link</h4>
             <div className="flex items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5 overflow-hidden">
                <p className="flex-1 text-[11px] text-slate-400 font-mono truncate">
                   {currentUrl || "Loading terminal address..."}
                </p>
                <Button variant="ghost" size="icon" onClick={copyToClipboard} className="h-8 w-8 hover:bg-white/10">
                   {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 text-slate-500" />}
                </Button>
             </div>
             <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest text-center">
                Type this URL into your phone&apos;s browser
             </p>
          </div>

          <div className="flex flex-col items-center gap-4 p-5 rounded-[2rem] bg-white/[0.02] border border-white/5">
             <div className="bg-white p-3 rounded-2xl">
                <QrCode className="h-28 w-28 text-black" />
             </div>
             <p className="text-center text-[10px] text-slate-500 font-bold uppercase tracking-widest">
               Instant Terminal Scan
             </p>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-[9px] font-black text-primary uppercase tracking-[0.3em] pl-1">How to Install</h4>
              <div className="grid grid-cols-1 gap-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">iOS</span>
                  <span className="text-[10px] text-slate-400">Share &gt; Add to Home</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Android</span>
                  <span className="text-[10px] text-slate-400">Menu &gt; Install App</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
