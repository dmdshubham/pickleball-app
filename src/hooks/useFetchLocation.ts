import { useState, useEffect } from 'react';
import { getCurrentPosition } from '@utils/commonUtils';

export const useFetchLocation = () => {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.warn(error);
      }
    };
    fetchLocation();
  }, []);

  return location;
};
