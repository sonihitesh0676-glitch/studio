"use client";

import React from "react";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import { CURRENCIES, CurrencyInfo } from "@/lib/currency-data";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface CurrencyPickerProps {
  value: CurrencyInfo;
  onChange: (currency: CurrencyInfo) => void;
  label?: string;
}

export function CurrencyPicker({ value, onChange, label }: CurrencyPickerProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const filtered = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-3">
      {label && <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">{label}</span>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between h-16 px-6 bg-white/5 hover:bg-white/10 border-white/5 text-left rounded-2xl transition-all"
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl filter saturate-150">{value.flag}</span>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none">{value.code}</span>
                <span className="text-[10px] text-muted-foreground font-medium truncate max-w-[120px]">
                  {value.country}
                </span>
              </div>
            </div>
            <ChevronDown className={cn("h-4 w-4 shrink-0 opacity-30 transition-transform", open && "rotate-180")} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-[320px] border-white/10 shadow-3xl bg-card/95 backdrop-blur-3xl rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-white/5">
            <div className="flex items-center gap-3 px-4 h-12 rounded-xl bg-white/5 focus-within:ring-2 focus-within:ring-primary/40 transition-all">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                className="flex h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground font-medium"
                placeholder="Find currency..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <ScrollArea className="h-[320px]">
            <div className="p-2 space-y-1">
              {filtered.map((currency) => (
                <button
                  key={currency.code}
                  className={cn(
                    "w-full flex items-center justify-between p-3.5 rounded-xl transition-all group",
                    value.code === currency.code
                      ? "bg-primary text-primary-foreground glow-primary"
                      : "hover:bg-white/5"
                  )}
                  onClick={() => {
                    onChange(currency);
                    setOpen(false);
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{currency.flag}</span>
                    <div className="flex flex-col text-left">
                      <span className="font-bold tracking-tight">{currency.code}</span>
                      <span className={cn(
                        "text-[10px] font-medium",
                        value.code === currency.code ? "text-primary-foreground/70" : "text-muted-foreground"
                      )}>
                        {currency.name}
                      </span>
                    </div>
                  </div>
                  {value.code === currency.code && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </ScrollArea>
        </PopoverContent>
      </Popover>
    </div>
  );
}
