import { useState, useEffect } from 'react';
import { getCurrentPosition } from '@utils/commonUtils';
import useLocationPermission from './useLocationPermission';

interface UseFetchLocationProps {
  setLocation?: (position: any) => void; // Optional
  isRefreshing?: boolean; // Optional
}

export const useFetchLocation = ({
  setLocation = () => {},
  isRefreshing = false,
}: UseFetchLocationProps = {}) => {
  const [isLoading, setIsLoading] = useState(true);
  const { hasPermission } = useLocationPermission();
  useEffect(() => {
    const fetchLocation = async () => {
      setIsLoading(true);
      try {
        const position = await getCurrentPosition();
        setLocation(position); // Call only if setLocation is defined
      } catch (error) {
        console.warn(error);
      } finally {
        setIsLoading(false);
      }
    };
    if (hasPermission) {
      fetchLocation();
    } else {
      setIsLoading(false);
    }
  }, [isRefreshing, setLocation, hasPermission]);

  return { isLoading };
};
