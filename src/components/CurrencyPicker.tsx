"use client";

import React from "react";
import { Check, ChevronDown, Search } from "lucide-react";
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
  compact?: boolean;
}

export function CurrencyPicker({ value, onChange, label, compact }: CurrencyPickerProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const filtered = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <span className="text-[10px] font-bold text-slate-600 uppercase px-4">{label}</span>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-between bg-white/5 border-2 border-white/5 rounded-[1.25rem] transition-all font-semibold hover:bg-white/10 hover:border-white/10 text-white",
              compact ? "h-14 px-5" : "h-16 px-6"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{value.flag}</span>
              <span className="text-base tracking-tight">{value.code}</span>
            </div>
            <ChevronDown className={cn("h-4 w-4 opacity-30 transition-transform", open && "rotate-180")} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-[300px] border-2 border-white/10 shadow-3xl rounded-[2.5rem] overflow-hidden bg-black/95 backdrop-blur-2xl">
          <div className="p-4">
            <div className="flex items-center gap-3 px-4 h-12 rounded-2xl bg-white/5 focus-within:ring-1 focus-within:ring-primary transition-all border border-white/5">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                className="flex h-full w-full bg-transparent text-sm outline-none placeholder:text-slate-600 text-white"
                placeholder="Search..."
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
                    "w-full flex items-center justify-between p-4 rounded-2xl transition-all text-sm group",
                    value.code === currency.code
                      ? "bg-primary text-white"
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
                      <span className="font-bold text-base text-white">{currency.code}</span>
                      <span className={cn(
                        "text-[10px] font-medium uppercase tracking-wider",
                        value.code === currency.code ? "text-white/70" : "text-slate-500 group-hover:text-primary/70"
                      )}>
                        {currency.name}
                      </span>
                    </div>
                  </div>
                  {value.code === currency.code && <Check className="h-5 w-5" />}
                </button>
              ))}
            </div>
          </ScrollArea>
        </PopoverContent>
      </Popover>
    </div>
  );
}