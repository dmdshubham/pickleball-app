import { useState, useEffect } from 'react';
import { getData } from '@apis/Config/commonRequests';
import { useLocation } from '../../hooks/useLocation';

export const useFetchCourts = (radius: number) => {
  const [courtsData, setCourtsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { lat, long, county } = useLocation();

  useEffect(() => {
    const fetchCourts = async () => {
      if (lat && long) {
        setLoading(true);
        try {
          const newRadius = (radius * 1609.34).toString(); // Convert miles to meters
          const url = `https://dev-api.pbgo.io/v1/locations/search?q=${county}&centre_at_lat=${lat}&centre_at_long=${long}&radius_in_meters=${newRadius}&filter_by=city`;
          console.log('Fetching courts:', url);

          const courtsdata = await getData(url);
          setCourtsData(courtsdata);
        } catch (err) {
          console.error('Error fetching courts:', err);
          setError(err);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCourts();
  }, [lat, long, radius]); // Trigger effect on radius change

  return {
    courtsData,
    loading,
    error,
  };
};
