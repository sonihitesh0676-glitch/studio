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
      {label && <span className="text-[10px] font-bold text-muted-foreground uppercase px-2">{label}</span>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-between bg-secondary/50 border-none rounded-2xl transition-all font-semibold",
              compact ? "h-12 px-4" : "h-14 px-6"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{value.flag}</span>
              <span className="text-sm">{value.code}</span>
            </div>
            <ChevronDown className={cn("h-4 w-4 opacity-30 transition-transform", open && "rotate-180")} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-[280px] border-none shadow-2xl rounded-[2rem] overflow-hidden">
          <div className="p-3">
            <div className="flex items-center gap-2 px-3 h-10 rounded-xl bg-secondary focus-within:ring-1 focus-within:ring-primary transition-all">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                className="flex h-full w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <ScrollArea className="h-[280px]">
            <div className="p-2 space-y-0.5">
              {filtered.map((currency) => (
                <button
                  key={currency.code}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-xl transition-all text-sm",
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
                      <span className="font-bold">{currency.code}</span>
                      <span className={cn(
                        "text-[10px]",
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
