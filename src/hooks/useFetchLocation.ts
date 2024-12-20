import { useState, useEffect } from 'react';
import { getCurrentPosition } from '@utils/commonUtils';

export const useFetchLocation = ({ setLocation, isRefreshing }) => {
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.warn(error);
      } finally {
        setIsLoading(false);
      }

    };
    fetchLocation();
  }, [isRefreshing]);

  return { isLoading};
};
