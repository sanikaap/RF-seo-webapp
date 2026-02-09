import { getAllCountries } from '@/lib/api';
import { CountryGrid } from '@/components/CountryGrid';
import { generateSeoMetadata } from '@/components/SeoHead';

export const metadata = generateSeoMetadata({
  title: 'CountryFacts - Explore 250+ Countries | Complete Country Database',
  description: 'Discover comprehensive information about 250+ countries and territories worldwide. Explore demographics, geography, languages, currencies, and more. Perfect for researchers, travelers, and students.',
  canonical: '/',
});

export default async function HomePage() {
  const countries = await getAllCountries();

  return <CountryGrid countries={countries} />;
}
