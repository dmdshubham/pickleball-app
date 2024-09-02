import { postRatings } from '@apis/Services/ratingApiService';
import { useState } from 'react';

const usePostRatings = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendRatings = async (data: any) => {
    setLoading(true);
    try {
      const response = await postRatings(data);
      setData(response);
    } catch (err) {
      setError('Error posting ratings');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, sendRatings };
};

export default usePostRatings;
