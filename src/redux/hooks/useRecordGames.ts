import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  addRecordResultMatchPlayer,
  postRecordGame,
  updateRecordResultMatchFormat,
  swapRecordResultMatchPlayers,
  cloneRecordResultMatch,
  fetchRecordResultList,
  changeRecordResultMatchPlayer,
  createRecordResultMatch,
  deleteRecordResultMatch,
  completeRecordGameDay,
  updateRecordResultMatchScore
} from '@redux/reducers/bracketsSlice';

export const useRecordGames = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { recordGameMatchList } = useSelector(
    (state: RootState) => state.reducer.bracketGame,
  );

  return {
    dispatch,
    addRecordResultMatchPlayer,
    postRecordGame,
    updateRecordResultMatchFormat,
    swapRecordResultMatchPlayers,
    cloneRecordResultMatch,
    fetchRecordResultList,
    changeRecordResultMatchPlayer,
    createRecordResultMatch,
    deleteRecordResultMatch,
    recordGameMatchList,
    completeRecordGameDay,
    updateRecordResultMatchScore
  };
};
