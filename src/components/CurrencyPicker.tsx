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
import { Input } from "@/components/ui/input";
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
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{label}</span>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between h-14 px-4 bg-card/50 hover:bg-secondary/50 border-border/50 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{value.flag}</span>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-lg leading-tight">{value.code}</span>
                <span className="text-xs text-muted-foreground truncate max-w-[120px]">
                  {value.name}
                </span>
              </div>
            </div>
            <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-[300px] border-border shadow-2xl bg-popover/95 backdrop-blur-xl">
          <div className="p-3 border-b border-border">
            <div className="flex items-center gap-2 px-3 h-10 rounded-md bg-secondary/50">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                className="flex h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                placeholder="Search country or currency..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <ScrollArea className="h-[300px]">
            <div className="p-2 space-y-1">
              {filtered.map((currency) => (
                <button
                  key={currency.code}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-md transition-all",
                    value.code === currency.code
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary"
                  )}
                  onClick={() => {
                    onChange(currency);
                    setOpen(false);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{currency.flag}</span>
                    <div className="flex flex-col text-left">
                      <span className="font-headline font-bold">{currency.code}</span>
                      <span className={cn(
                        "text-xs",
                        value.code === currency.code ? "text-primary-foreground/70" : "text-muted-foreground"
                      )}>
                        {currency.country}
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
