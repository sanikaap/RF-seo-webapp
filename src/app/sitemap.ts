import { MetadataRoute } from "next";
import { getAllCountries } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const countries = await getAllCountries();

  const countryPages = countries.map((country) => ({
    url: `${baseUrl}/country/${country.cca3.toLowerCase()}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...countryPages,
  ];
}
