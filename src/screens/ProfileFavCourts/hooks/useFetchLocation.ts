import { getCurrentPosition } from '@utils/commonUtils';
import { useEffect } from 'react';
interface useHandleSearchCourt {
  setLocation: (position: unknown) => void;
}

export const useFetchLocation = ({ setLocation }: useHandleSearchCourt) => {
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.log(error);
      }
    };
    fetchLocation();
  }, []);
};
