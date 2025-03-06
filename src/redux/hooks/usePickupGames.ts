import { useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import {
  fetchPoolIdFromGame,
  fetchMatchesFromPoolId,
  CancelMatch,
  UnCancelMatch,
} from '@redux/reducers/bracketsSlice';
import {
  MatchesPoolsIdPropsType,
  PoolMatchesPropTypes,
} from '../../types/common';
import { Status } from '@enums/ENUM';

export const usePickupGames = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState<boolean>(false);
  const [poolMatchLoading, setPoolMatchLoading] = useState<boolean>(false);
  const [matchesPools, setMatchesPools] = useState<MatchesPoolsIdPropsType>();
  const [poolMatches, setPoolMatches] = useState<PoolMatchesPropTypes>();

  const fetchPoolIdAndSize = async (game_id: string) => {
    setLoading(true);
    try {
      await dispatch(fetchPoolIdFromGame(game_id))
        .then(res => {
          if (res?.meta.requestStatus === Status.FULLFILLED) {
            setMatchesPools(res.payload as MatchesPoolsIdPropsType);
          }
        })
        .catch()
        .finally(() => setLoading(false));
    } catch (error) {
      sentryCaptureException(error, 'Error fetching pool id data');
    } finally {
      setLoading(false);
    }
  };
  const getMatchesFromPool = async (pool_id: string) => {
    setPoolMatchLoading(true);
    try {
      await dispatch(fetchMatchesFromPoolId(pool_id))
        .then(res => {
          if (res?.meta.requestStatus === Status.FULLFILLED) {
            setPoolMatches(res.payload as PoolMatchesPropTypes);
          }
        })
        .catch()
        .finally(() => setPoolMatchLoading(false));
    } catch (error) {
      sentryCaptureException(error, 'Error fetching matches list data');
    } finally {
      setPoolMatchLoading(false);
    }
  };

  return {
    loading,
    matchesPools,
    poolMatches,
    fetchPoolIdAndSize,
    getMatchesFromPool,
    dispatch,
    CancelMatch,
    UnCancelMatch,
    poolMatchLoading,
  };
};
