import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';
import { useState, useEffect, useCallback } from 'react';
import Config from 'react-native-config';
import Geolocation from '@react-native-community/geolocation';

export const useLocation = () => {
  const [location, setLocation] = useState(null);
  const [lat, setLat] = useState(null);
  const [long, setLong] = useState(null);
  const [city, setCity] = useState('');
  const [county, setCounty] = useState('');
  const [zipCode, setZipCode] = useState('');

  const updateLocationData = useCallback(async (position: any) => {
    try {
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
        const postalCode = addressComponents.find(component =>
          component.types.includes('postal_code'),
        );
        const zipCode = postalCode ? postalCode.long_name : null;
        setCity(city || '');
        setCounty(state || '');
        setZipCode(zipCode);
      }
    } catch (error) {
      console.error('Error fetching location:', error);
    }
  }, []);

  const startLocationWatch = useCallback(() => {
    Geolocation.setRNConfiguration({
      enableHighAccuracy: true,
      skipPermissionRequests: false,
      authorizationLevel: 'whenInUse',
    });

    const watchId = Geolocation.watchPosition(
      position => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        updateLocationData(coords);
      },
      error => {
        console.error('Location watch error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 200, // Minimum distance between updates (in meters)
        interval: 5000, // Minimum time between updates
        fastestInterval: 2000,
      },
    );

    return () => {
      Geolocation.clearWatch(watchId);
    };
  }, [updateLocationData]);

  const updateLocation = useCallback(() => {
    Geolocation.getCurrentPosition(
      position => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        updateLocationData(coords);
      },
      error => {
        console.error('Error getting current location:', error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  }, [updateLocationData]);

  useEffect(() => {
    updateLocation();
    const cleanupWatch = startLocationWatch();
    return () => {
      cleanupWatch();
    };
  }, [updateLocation, startLocationWatch]);

  return {
    location,
    lat,
    long,
    city,
    county,
    zipCode,
    updateLocation,
  };
};
