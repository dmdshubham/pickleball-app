import { useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import {
  fetchPoolIdFromGame,
  fetchMatchesFromPoolId,
  CancelMatch,
  UnCancelMatch,
  startAnotherKotcRound,
  deletePreviousKotcRound,
  getKotcDuprMatchList,
  fetchPickupGameRemovePlayerList
} from '@redux/reducers/bracketsSlice';
import {
  KotcAndDuprMatchesResponseProps,
  MatchesPoolsIdPropsType,
  PoolMatchesPropTypes,
  KotcDuprMatchListProps,
} from '../../types/common';
import { Status } from '@enums/ENUM';
import { CountInt } from '@constants/common';

export const usePickupGames = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState<boolean>(false);
  const [poolMatchLoading, setPoolMatchLoading] = useState<boolean>(false);
  const [matchesPools, setMatchesPools] = useState<MatchesPoolsIdPropsType>();
  const [poolMatches, setPoolMatches] = useState<PoolMatchesPropTypes>();
  const [kotcDuprMatches, setKotcDuprMatches] =
    useState<KotcAndDuprMatchesResponseProps>();
  const [kotcDuprLoading, setKotcDuprLoading] = useState<boolean>(false);
  const [currentRoundIndex, setCurrentRoundIndex] = useState<number>(
    CountInt.count0,
  );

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
  const getMatchesFromPool = async (pool_id: string, isLoading: boolean) => {
    setPoolMatchLoading(isLoading);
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
  const fetchKotcDuprMatches = async (
    game_day_id: string,
    isShowIndicator: boolean,
  ) => {
    setKotcDuprLoading(isShowIndicator);
    await dispatch(getKotcDuprMatchList(game_day_id))
      .then(res => {
        if (res?.meta.requestStatus === Status.FULLFILLED) {
          const data = res.payload as KotcAndDuprMatchesResponseProps;
          setKotcDuprMatches(data);
          setCurrentRoundIndex(
            Object.keys(data.results.round_matches).length - CountInt.count1,
          );
        }
      })
      .catch()
      .finally(() => setKotcDuprLoading(false));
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
    startAnotherKotcRound,
    deletePreviousKotcRound,
    fetchKotcDuprMatches,
    kotcDuprMatches,
    kotcDuprLoading,
    setCurrentRoundIndex,
    currentRoundIndex,
    fetchPickupGameRemovePlayerList
  };
};
