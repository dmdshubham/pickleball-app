import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { CancelMatch, UnCancelMatch } from '@redux/reducers/cancelMatchSlice';

const useCancelMatch = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: CancelMatchData, loading } = useSelector(
    (state: RootState) => state?.reducer?.cancelMatchSlice,
  );
  const handleCancelMatch = (uuid: string) => {
    dispatch(CancelMatch(uuid));
  };

  const handleUnCancelMatch = (uuid: string) => {
    dispatch(UnCancelMatch(uuid));
  };


  return { handleCancelMatch, handleUnCancelMatch, CancelMatchData, loading };
};
export default useCancelMatch;
