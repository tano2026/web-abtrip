export async function getUserLocation() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return {
      city: data.city,
      country: data.country_name,
      countryCode: data.country_code,
      region: data.region,
      latitude: data.latitude,
      longitude: data.longitude,
      ip: data.ip
    };
  } catch (error) {
    console.error('Error fetching location:', error);
    return null;
  }
}

export function getNearestAirport(city: string, countryCode: string, airports: any[]) {
  // Simple matching logic: first try by city, then by country
  const byCity = airports.find(a => a.city.toLowerCase().includes(city.toLowerCase()));
  if (byCity) return byCity;
  
  const byCountry = airports.find(a => a.countryCode === countryCode || a.country.toLowerCase() === countryCode.toLowerCase());
  return byCountry || airports[0]; // Fallback to first airport (usually HAN or SGN)
}
