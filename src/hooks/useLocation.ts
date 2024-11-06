import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';
import { getCurrentPosition } from '@utils/commonUtils';
import { useState, useEffect } from 'react';
import Config from 'react-native-config';

export const useLocation = () => {
  const [location, setLocation] = useState(null);
  const [lat, setLat] = useState(null);
  const [long, setLong] = useState(null);
  const [city, setCity] = useState('');
  const [county, setCounty] = useState('');
  const [zipCode, setZipCode] = useState('');

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);

        setLat(position?.latitude);
        setLong(position?.longitude);

        const getAddr = `${API_ENDPOINTS.GOOGLE_API}=${position.latitude},${position.longitude}&key=${Config.GOOOGLE_KEY}`;

        const response = await getData(getAddr);
        const data = await response;
        if (data.results.length > 0) {
          const addressComponents = data.results[0].address_components;
          const city = addressComponents.find(component =>
            component.types.includes('locality'),
          )?.long_name;
          const state = addressComponents.find(component =>
            component.types.includes('administrative_area_level_1'),
          )?.long_name;
          const postalCode = addressComponents.find(component => component.types.includes('postal_code'));
          const zipCode = postalCode ? postalCode.long_name : null;
          setCity(city || '');
          setCounty(state || '');
          setZipCode(zipCode);
        }
      } catch (error) {
        console.error('Error fetching location:', error);
        sentryCaptureException(error, sentryEvents.GET_LOCATION_DETAILS);
      }
    };
    fetchLocation();
  }, []);

  return { location, lat, long, city, county, zipCode};
};
