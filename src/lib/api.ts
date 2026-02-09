import { Country, CountryListItem } from '@/types/country';

const BASE_URL = 'https://restcountries.com/v3.1';

export async function getAllCountries(): Promise<CountryListItem[]> {
  const response = await fetch(`${BASE_URL}/all?fields=name,cca2,cca3,region,flags,population,capital`, {
    next: { revalidate: 86400 } // Cache for 24 hours
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch countries');
  }
  
  const countries = await response.json();
  return countries.sort((a: CountryListItem, b: CountryListItem) => 
    a.name.common.localeCompare(b.name.common)
  );
}

export async function getCountryByCode(code: string): Promise<Country | null> {
  try {
    const response = await fetch(`${BASE_URL}/alpha/${code}`, {
      next: { revalidate: 86400 } // Cache for 24 hours
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data[0];
  } catch (error) {
    console.error('Error fetching country:', error);
    return null;
  }
}

export async function getCountriesByRegion(region: string): Promise<CountryListItem[]> {
  const response = await fetch(`${BASE_URL}/region/${region}?fields=name,cca2,cca3,region,flags,population,capital`, {
    next: { revalidate: 86400 }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch countries by region');
  }
  
  const countries = await response.json();
  return countries.sort((a: CountryListItem, b: CountryListItem) => 
    a.name.common.localeCompare(b.name.common)
  );
}

export const REGIONS = [
  'Africa',
  'Americas',
  'Antarctic',
  'Asia',
  'Europe',
  'Oceania'
];
