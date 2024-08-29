import { useCallback } from 'react';
interface useHandleSearchCourt {
  filteredData: Array<Object>;
  setSearchText: (text: string) => void;
  setFilteredData: (filtered: Array<Object>) => void;
}

export const useHandleSearchCourt = ({
  filteredData,
  setSearchText,
  setFilteredData,
}: useHandleSearchCourt) => {
  useCallback(
    (text: string) => {
      setSearchText(text);
      if (text === '') {
        setFilteredData(filteredData);
      } else {
        const filtered = filteredData.filter(
          court =>
            court.name.toLowerCase().includes(text.toLowerCase()) ||
            court.location.address.toLowerCase().includes(text.toLowerCase()),
        );
        setFilteredData(filtered);
      }
    },
    [filteredData],
  );
};
