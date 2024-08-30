import { useEffect } from 'react';
interface useHandleSearchCourt {
  setLocation: (position: unknown) => void;
  setFilteredData: (courts: unknown) => void;
  setFavCourtIds: (favCourtData: unknown) => void;
  courts: Array<Object>;
  favCourtData: Array<Object>;
}

export const useSetCourtData = ({
  setFilteredData,
  setFavCourtIds,
  courts,
  favCourtData,
}: useHandleSearchCourt) => {
  useEffect(() => {
    setFilteredData(courts);
    setFavCourtIds(favCourtData.data);
  }, [courts, favCourtData]);
};
