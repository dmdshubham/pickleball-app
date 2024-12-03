import { useState, useEffect } from 'react';
import { getCurrentPosition } from '@utils/commonUtils';

export const useFetchLocation = ({ setLocation, isRefreshing }) => {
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
  }, [isRefreshing]);
};
