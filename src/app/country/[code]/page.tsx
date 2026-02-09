import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getCountryByCode, getAllCountries } from '@/lib/api';
import { generateSeoMetadata } from '@/components/SeoHead';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  MapPin, 
  Users, 
  Globe, 
  DollarSign, 
  Clock, 
  Languages,
  Map,
  ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PageProps {
  params: {
    code: string;
  };
}

export async function generateStaticParams() {
  const countries = await getAllCountries();
  
  return countries.map((country) => ({
    code: country.cca3.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const country = await getCountryByCode(params.code.toUpperCase());
  
  if (!country) {
    return {
      title: 'Country Not Found - CountryFacts',
    };
  }

  const capital = country.capital?.[0] || 'N/A';
  const description = `Explore detailed information about ${country.name.common}. Capital: ${capital}. Population: ${country.population.toLocaleString()}. Region: ${country.region}. Learn about languages, currencies, timezones, and more.`;

  return generateSeoMetadata({
    title: `${country.name.common} - ${capital} | CountryFacts`,
    description,
    canonical: `/country/${params.code}`,
    ogImage: country.flags.svg || country.flags.png,
  });
}

export default async function CountryPage({ params }: PageProps) {
  const country = await getCountryByCode(params.code.toUpperCase());

  if (!country) {
    notFound();
  }

  const languages = country.languages 
    ? Object.values(country.languages).join(', ')
    : 'N/A';

  const currencies = country.currencies
    ? Object.entries(country.currencies)
        .map(([code, data]) => `${data.name} (${data.symbol || code})`)
        .join(', ')
    : 'N/A';

  const timezones = country.timezones?.join(', ') || 'N/A';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: country.name.common,
    alternateName: country.name.official,
    description: `Official country information for ${country.name.common}`,
    geo: country.latlng ? {
      '@type': 'GeoCoordinates',
      latitude: country.latlng[0],
      longitude: country.latlng[1],
    } : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <Navbar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-screen">
        <Link href="/">
          <Button variant="ghost" className="mb-5 -ml-2 h-9 hover:translate-x-[-4px] transition-transform">
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Button>
        </Link>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 mb-8 sm:mb-10">
          <div className="space-y-5">
            <div className="animate-in fade-in slide-in-from-left duration-500">
              <Badge className="mb-3 border-primary/20">{country.region}</Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-2">
                {country.name.common}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground">
                {country.name.official}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-left duration-500 delay-100">
              {country.capital && country.capital[0] && (
                <div className="flex items-start gap-2.5 group">
                  <div className="rounded-lg bg-primary/5 p-2 border border-primary/10 transition-colors group-hover:bg-primary/10">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Capital</p>
                    <p className="font-semibold text-sm">{country.capital[0]}</p>
                  </div>
                </div>
              )}
              
              <div className="flex items-start gap-2.5 group">
                <div className="rounded-lg bg-primary/5 p-2 border border-primary/10 transition-colors group-hover:bg-primary/10">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Population</p>
                  <p className="font-semibold text-sm">{country.population.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5 group">
                <div className="rounded-lg bg-primary/5 p-2 border border-primary/10 transition-colors group-hover:bg-primary/10">
                  <Globe className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Region</p>
                  <p className="font-semibold text-sm">{country.subregion || country.region}</p>
                </div>
              </div>
              
              {country.area && (
                <div className="flex items-start gap-2.5 group">
                  <div className="rounded-lg bg-primary/5 p-2 border border-primary/10 transition-colors group-hover:bg-primary/10">
                    <Map className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Area</p>
                    <p className="font-semibold text-sm">{country.area.toLocaleString()} km²</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="relative aspect-[3/2] overflow-hidden rounded-lg border shadow-lg animate-in fade-in slide-in-from-right duration-500">
            <Image
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <Separator className="my-8 sm:my-10" />

        {/* Details Section */}
        <div className="grid sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom duration-500 delay-200">
          <Card className="border-muted-foreground/10 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Languages className="h-4 w-4" />
                Languages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{languages}</p>
            </CardContent>
          </Card>

          <Card className="border-muted-foreground/10 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <DollarSign className="h-4 w-4" />
                Currency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{currencies}</p>
            </CardContent>
          </Card>

          <Card className="border-muted-foreground/10 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="h-4 w-4" />
                Timezones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{timezones}</p>
            </CardContent>
          </Card>

          <Card className="border-muted-foreground/10 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Globe className="h-4 w-4" />
                Codes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p><span className="font-medium text-foreground">ISO 2:</span> {country.cca2}</p>
                <p><span className="font-medium text-foreground">ISO 3:</span> {country.cca3}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {country.continents && country.continents.length > 0 && (
          <Card className="mt-4 border-muted-foreground/10 animate-in fade-in slide-in-from-bottom duration-500 delay-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Continents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {country.continents.map((continent) => (
                  <Badge key={continent} variant="secondary" className="text-xs">
                    {continent}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {country.maps && (
          <Card className="mt-4 border-muted-foreground/10 animate-in fade-in slide-in-from-bottom duration-500 delay-400">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Maps</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <a
                href={country.maps.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="outline" size="sm" className="hover:translate-y-[-2px] transition-transform">
                  Google Maps
                </Button>
              </a>
              <a
                href={country.maps.openStreetMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="outline" size="sm" className="hover:translate-y-[-2px] transition-transform">
                  OpenStreetMap
                </Button>
              </a>
            </CardContent>
          </Card>
        )}
      </main>
    </>
  );
}
