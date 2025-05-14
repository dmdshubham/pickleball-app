import { AddressComponent, CountryStateZip } from "./type";

export const pluralizeCourt = (totalCourts: number) => {
  if (totalCourts === 1) {return `${totalCourts} Court`;}
  return `${totalCourts} Courts`;
};

export const getCountryStateZip = (addressComponents?: AddressComponent[]): CountryStateZip => {
  let country = '';
  let state = '';
  let zipcode = '';

  addressComponents?.forEach(component => {
    if (component.types.includes('country')) {
      country = component.long_name;
    }
    if (component.types.includes('administrative_area_level_1')) {
      state = component.long_name;
    }
    if (component.types.includes('postal_code')) {
      zipcode = component.long_name;
    }
  });

  return { country, state, zipcode };
};

export function findCountryByTitle(countries, title) {
  return countries.find(country => country?.title === title) || null;
}

export const getFormattedDate = () => {
  const today = new Date();

  const weekday = today.toLocaleDateString('en-US', { weekday: 'long' }); 
  const day = today.toLocaleDateString('en-US', { day: '2-digit' }); 
  const month = today.toLocaleDateString('en-US', { month: 'long' });

  return `${weekday} ${day}, ${month}`;
};


export const sanitizeText = (text: string): string => {
  return text.replace(/[.*+?^!@~_${}()|\[\]\\-]/g, '');
};