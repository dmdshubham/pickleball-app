import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  createPoolGameDay,
  resetCreatePoolGameDayData,
} from '@redux/reducers/createPoolGameDaySlice';
import { CreatePoolGameDayDataTypes } from '@screens/BracketBuilder/BracketPools/types';

export const useCreatePoolGameDay = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, poolGameDayData } = useSelector(
    (state: RootState) => state.reducer.createPoolGameDay,
  );

  const CreatePoolGameDay = (params: CreatePoolGameDayDataTypes) => {
    dispatch(createPoolGameDay(params));
  };
  const ResetCreatePoolGameDay = () => {
    dispatch(resetCreatePoolGameDayData());
  };

  return {
    loading,
    error,
    poolGameDayData,
    CreatePoolGameDay,
    ResetCreatePoolGameDay,
  };
};
