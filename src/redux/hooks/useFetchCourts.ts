import { useState, useEffect } from 'react';
import { getData } from '@apis/Config/commonRequests';
import { useLocation } from '../../hooks/useLocation';
import { CourtListTypeProps } from '@screens/CreateGroup/types';

export const useFetchCourts = (radius: number) => {
  const [courtsData, setCourtsData] = useState<CourtListTypeProps[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { lat, long, county } = useLocation();

  useEffect(() => {
    const fetchCourts = async () => {
      if (lat && long && county) {
        setLoading(true);
        try {
          //TODO: need to create a proper enpoints and call this api
          const url = `https://dev-api.pbgo.io/v1/locations/search?q=${county}&centre_at_lat=${lat}&centre_at_long=${long}&radius_in_meters=10000&filter_by=city`;
          const courtsdata = await getData(url);
          setCourtsData(courtsdata);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCourts();
  }, [lat, long, radius, county]);

  return {
    courtsData,
    loading,
    error,
  };
};
