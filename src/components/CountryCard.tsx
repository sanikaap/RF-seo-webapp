import Link from 'next/link';
import Image from 'next/image';
import { CountryListItem } from '@/types/country';
import { Card, CardContent } from '@/components/ui/card';
import { Users, MapPin } from 'lucide-react';

interface CountryCardProps {
  country: CountryListItem;
}

export function CountryCard({ country }: CountryCardProps) {
  const countrySlug = country.cca3.toLowerCase();
  
  return (
    <Link href={`/country/${countrySlug}`} className="block h-full group">
      <Card className="overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 h-full border-muted-foreground/20">
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted/50 to-muted/80">
          <Image
            src={country.flags.svg || country.flags.png}
            alt={`Flag of ${country.name.common}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
        <CardContent className="p-3">
          <h3 className="text-sm font-semibold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {country.name.common}
          </h3>
          <div className="space-y-1.5 text-xs text-muted-foreground">
            {country.capital && country.capital[0] && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-primary flex-shrink-0" />
                <span className="line-clamp-1">{country.capital[0]}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Users className="h-3 w-3 text-primary flex-shrink-0" />
              <span>{country.population.toLocaleString()}</span>
            </div>
          </div>
          <div className="mt-2 inline-flex items-center rounded px-2 py-0.5 text-[10px] font-medium text-primary bg-primary/10 border border-primary/20">
            {country.region}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
