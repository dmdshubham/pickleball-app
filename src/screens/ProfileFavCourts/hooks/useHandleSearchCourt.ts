import { useCallback } from 'react';
interface useHandleSearchCourt {
  courts: Array<Object>;
  setSearchText: (text: string) => void;
  setFilteredData: (filtered: Array<Object>) => void;
}

export const useHandleSearchCourt = ({
  courts,
  setSearchText,
  setFilteredData,
}: useHandleSearchCourt) => {
  return useCallback(
    (text: string) => {
      console.log('text', text);

      setSearchText(text);
      if (text === '') {
        setFilteredData(courts);
      } else {
        const filtered = courts.filter(
          court =>
            court.court_name.toLowerCase().includes(text.toLowerCase()) ||
            court.full_address.toLowerCase().includes(text.toLowerCase()),
        );
        setFilteredData(filtered);
      }
    },
    [courts],
  );
};
