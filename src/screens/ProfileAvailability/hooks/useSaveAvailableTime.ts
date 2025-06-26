import { useDispatch, useSelector } from 'react-redux';
import {
  resetAvailableData,
  saveAvailableTime,
} from '../reducers/saveAvailableTimeSlice';
import { SaveAvailabilityProps } from '../types';
import { useEffect } from 'react';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';
import { AppDispatch, RootState } from '@redux/store';
import { Status } from '@enums/ENUM';
import { goBack } from '@utils/navUtils';

export const useSaveAvailableTime = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { updateUserDetailAPI } = useUpdateUserDetails();
  const { loading, error, data } = useSelector(
    (state: RootState) => state.reducer.saveAvailableTime,
  );
  const saveAvailability = (params: SaveAvailabilityProps) => {
    dispatch(saveAvailableTime(params)).then(response => {
      goBack();

      if (response?.meta?.requestStatus === Status.FULLFILLED) {
        updateUserDetailAPI({
          profile_step: Steps.Step7,
        });
      }
    });
  };

  useEffect(() => {
    dispatch(resetAvailableData());
  }, [data]);

  return { loading, error, saveAvailability, data };
};
