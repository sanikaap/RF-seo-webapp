'use client';

import Link from 'next/link';
import { useState, useCallback } from 'react';
import { Search, Globe } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { REGIONS } from '@/lib/api';

interface NavbarProps {
  onSearchChange?: (value: string) => void;
  onRegionChange?: (value: string) => void;
}

export function Navbar({ onSearchChange, onRegionChange }: NavbarProps) {
  const [search, setSearch] = useState('');

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    onSearchChange?.(value);
  }, [onSearchChange]);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-lg shadow-lg backdrop-saturate-150">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link 
            href="/" 
            className="flex items-center gap-2.5 flex-shrink-0 group"
          >
            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Globe className="h-5 w-5 text-primary transition-transform group-hover:rotate-12" />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight">CountryFacts</span>
          </Link>

          <div className="flex items-center gap-3 flex-1 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search countries..."
                className="pl-10 h-11 border-muted-foreground/20 bg-muted/50 focus-visible:ring-2 focus-visible:ring-primary/20 rounded-lg transition-all"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>
            
            <Select onValueChange={onRegionChange}>
              <SelectTrigger className="w-[130px] sm:w-[160px] h-11 border-muted-foreground/20 bg-muted/50 rounded-lg">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {REGIONS.map((region) => (
                  <SelectItem key={region} value={region.toLowerCase()}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </nav>
  );
}
