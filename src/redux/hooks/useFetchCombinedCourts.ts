import { useState, useEffect } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { CourtListTypeProps } from '@screens/CreateGroup/types';
import { getCombinedCourts } from '@apis/Services/courtsApiService';
import { validationDataLocations } from '../../models/combinedCourtsModel';

export const useFetchCombinedCourts = () => {
  const [courtsData, setCourtsData] = useState<CourtListTypeProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { lat, long, county } = useLocation();

  useEffect(() => {
    const fetchCombinedCourts = async () => {
      if (lat && long && county) {
        setLoading(true);
        try {
          const params = { county, lat, long };
          const courtsdata = await getCombinedCourts(params);
          const validatedData = validationDataLocations(courtsdata);
          setCourtsData(validatedData);
          setLoading(false);
        } catch (err) {
          setError(err);
          setLoading(false);
        } finally {
          setLoading(false);
        }
      }

      setTimeout(() => {
        setLoading(false);
      }, 5000);
    };

    fetchCombinedCourts();
  }, [lat, long, county]);

  return {
    courtsData,
    loading,
    error,
  };
};
