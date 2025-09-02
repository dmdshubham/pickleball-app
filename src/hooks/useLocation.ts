import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';
import { useState, useEffect, useCallback, useRef } from 'react';
import Config from 'react-native-config';
import Geolocation from '@react-native-community/geolocation';
import { UseLocationEnum } from '@enums/ENUM';
import { Timeout } from '@constants/common';

export const useLocation = () => {
  const [locationData, setLocationData] = useState({
    lat: null,
    long: null,
    city: '',
    county: '',
    zipCode: '',
    loading: true,
  });
  const isMounted = useRef<boolean>(true);

  const updateLocationData = useCallback(async (position) => {
    try {
      if (!position) return;
      const { latitude, longitude } = position;
      const getAddr = `${API_ENDPOINTS.GOOGLE_API}=${latitude},${longitude}&key=${Config.GOOOGLE_KEY}`;
      const response = await getData(getAddr);
      const data = await response;

      if (data?.results?.length > 0) {
        const addressComponents = data.results[0]?.address_components || [];
        const city = addressComponents.find((component) =>
          component.types.includes(UseLocationEnum.locality)
        )?.long_name;
        const county = addressComponents.find((component) =>
          component.types.includes(UseLocationEnum.administrative_area_level)
        )?.long_name;
        const zipCode = addressComponents.find((component) =>
          component.types.includes(UseLocationEnum.postalCode)
        )?.long_name;

        if (isMounted.current) {
          setLocationData((prev) => ({
            ...prev,
            lat: latitude,
            long: longitude,
            city: city || prev.city,
            county: county || prev.county,
            zipCode: zipCode || prev.zipCode,
            loading: false,
          }));
        }
      }
    } catch (error) {
      if (isMounted.current) {
        setLocationData((prev) => ({ ...prev, loading: false }));
      }
    }
  }, []);

  const getCurrentLocation = useCallback(() => {
    Geolocation.getCurrentPosition(
      (position) => {
        const coords = position.coords;
        updateLocationData(coords);
      },
      (error) => {
        if (isMounted.current) {
          setLocationData((prev) => ({ ...prev, loading: false }));
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 1000 },
    );
  }, [updateLocationData]);

  const startLocationWatch = useCallback(() => {
    const watchId = Geolocation.watchPosition(
      (position) => {
        const coords = position.coords;
        updateLocationData(coords);
      },
      (error) => {},
      {
        enableHighAccuracy: true,
        distanceFilter: Timeout.timeout100, // Update only when user moves 100m
        interval: Timeout.timeout5Sec, // Polling interval
        fastestInterval: Timeout.timeout2Sec,
      }
    );

    return () => Geolocation.clearWatch(watchId);
  }, [updateLocationData]);

  useEffect(() => {
    isMounted.current = true;
    getCurrentLocation();
    const cleanupWatch = startLocationWatch();

    return () => {
      isMounted.current = false;
      cleanupWatch();
    };
  }, [getCurrentLocation, startLocationWatch]);

  return {
    ...locationData,
    updateLocation: getCurrentLocation,
  };
};
