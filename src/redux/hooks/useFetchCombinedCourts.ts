import { useState, useEffect } from 'react';
import { getData } from '@apis/Config/commonRequests';
import { useLocation } from '../../hooks/useLocation';
import { CourtListTypeProps } from '@screens/CreateGroup/types';
import { MapRadius } from '@constants/common';

export const useFetchCombinedCourts = () => {
  const [courtsData, setCourtsData] = useState<CourtListTypeProps[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { lat, long, county } = useLocation();

  useEffect(() => {
    const fetchCombinedCourts = async () => {
      if (lat && long && county) {
        setLoading(true);
        try {
          const url = `https://dev-api.pbgo.io/v1/users/combined-courts?q=${county}&centre_at_lat=${lat}&centre_at_long=${long}&radius_in_meters=${MapRadius}`;
          const courtsdata = await getData(url);
          setCourtsData(courtsdata);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCombinedCourts();
  }, [lat, long, county]);

  return {
    courtsData,
    loading,
    error,
  };
};
