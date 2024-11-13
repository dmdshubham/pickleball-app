import { useState, useEffect } from 'react';
import { getData } from '@apis/Config/commonRequests';
import { useLocation } from '../../hooks/useLocation';
import { CourtListTypeProps } from '@screens/CreateGroup/types';
import { getCourtAPI } from '@apis/Services/courtsApiService';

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
          const params = {county,lat,long,filter_by:'city'};
          const courtsdata = await getCourtAPI(params);
          setCourtsData(courtsdata);
          setLoading(false);
        } catch (err) {
          setError(err);
          setLoading(false);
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
