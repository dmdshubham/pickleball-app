import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';
import { useState, useEffect, useCallback } from 'react';
import Config from 'react-native-config';
import Geolocation from '@react-native-community/geolocation';
import { UseLocationEnum } from '@enums/ENUM';

export const useLocation = () => {
  const [location, setLocation] = useState(null);
  const [lat, setLat] = useState(null);
  const [long, setLong] = useState(null);
  const [city, setCity] = useState('');
  const [county, setCounty] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [loading, setLoading] = useState(false);

  const updateLocationData = useCallback(async (position: any) => {
    try {
      setLoading(true);
      setLocation(position);
      setLat(position?.latitude);
      setLong(position?.longitude);

      const getAddr = `${API_ENDPOINTS.GOOGLE_API}=${position.latitude},${position.longitude}&key=${Config.GOOOGLE_KEY}`;
      const response = await getData(getAddr);
      const data = await response;
      if (data?.results?.length > 0) {
        const addressComponents = data?.results[0]?.address_components;
        const city = addressComponents.find(component =>
          component.types.includes(UseLocationEnum.locality),
        )?.long_name;
        const state = addressComponents.find(component =>
          component.types.includes(UseLocationEnum.administrative_area_level),
        )?.long_name;
        const postalCode = addressComponents.find(component =>
          component.types.includes(UseLocationEnum.postalCode),
        );
        const zipCode = postalCode ? postalCode.long_name : null;
        setCity(city || '');
        setCounty(state || '');
        setZipCode(zipCode);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }, []);

  const startLocationWatch = useCallback(() => {
    Geolocation.setRNConfiguration({
      enableHighAccuracy: false,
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
      error => {},
      {
        enableHighAccuracy: true,
        distanceFilter: 100, // Minimum distance between updates (in meters)
        interval: 3000, // Minimum time between updates
        fastestInterval: 1000,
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
      error => {},
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 },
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
    loading,
  };
};
