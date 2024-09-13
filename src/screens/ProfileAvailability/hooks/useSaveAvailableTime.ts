import { useDispatch, useSelector } from 'react-redux';
import {
  resetAvailableData,
  saveAvailableTime,
} from '../reducers/saveAvailableTimeSlice';
import { SaveAvailabilityProps } from '../types';
import { useEffect } from 'react';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';

export const useSaveAvailableTime = () => {
  const dispatch = useDispatch();
  const { updateUserDetailAPI } = useUpdateUserDetails();
  const { loading, error, data } = useSelector(
    state => state.reducer.saveAvailableTime,
  );
  const saveAvailability = (params: SaveAvailabilityProps) => {
    dispatch(saveAvailableTime(params));
  };

  useEffect(() => {
    const params = {
      profile_step: Steps.Step7,
    };
    updateUserDetailAPI(params);
    dispatch(resetAvailableData());
  }, [data]);

  return { loading, error, saveAvailability, data };
};
