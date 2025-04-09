import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';

import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { fetchFinalStandings } from '@redux/reducers/bracketsSlice';
import { Status } from '@enums/ENUM';
import {
  FinalStandingsDataProps,
  leaderBoardPlayerDataTypeProps,
} from '../../../types/common';
import { styles } from './styles';
import { leaderBoardStyles } from '../styles';
import FinalStandingTable from '../components/FinalStandingTable';
import { CountInt } from '@constants/common';
import { useIsFocused } from '@react-navigation/native';

interface FinalStandingsPropTypes {
  gameDayId?: string;
}

const FinalStandings = ({ gameDayId }: FinalStandingsPropTypes) => {
  const dispatch = useDispatch<AppDispatch>();
  const isFocused = useIsFocused();
  const [finalStandingsData, setFinalStandingsData] =
    useState<FinalStandingsDataProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [playerData, setPlayerData] =
    useState<leaderBoardPlayerDataTypeProps>();

  useEffect(() => {
    if (gameDayId && isFocused) {
      _handleFinalStandings(gameDayId);
    }
  }, [gameDayId && isFocused]);

  const _handleFinalStandings = useCallback(
    (game_day_id: string) => {
      setLoading(true);
      dispatch(fetchFinalStandings(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setFinalStandingsData(res.payload as FinalStandingsDataProps);
          }
        })
        .finally(() => setLoading(false));
    },
    [dispatch],
  );

  useEffect(() => {
    const arrangePlayerData = async () => {
      const transformedData = {
        standing: finalStandingsData?.results?.system_standings_final.map(
          player => ({
            id: player?.id,
            playerName: player?.player_one_name,
            playerProfile: player?.player_one_pic,
            stat1: player?.pool_name,
            stat2: player?.w_percent.toFixed(CountInt.count2),
            stat3: `${player.wins} - ${player.losses}` || `0 - 0`,
            stat4:
              `${player.points_earned} - ${player.points_against}` || `0 - 0`,
            stat5: CountInt.count0,
          }),
        ),
      };

      setPlayerData(transformedData);
    };
    arrangePlayerData();
  }, [finalStandingsData]);

  return (
    <View style={leaderBoardStyles.container}>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          style={styles.leaderBoardContainer}
          contentContainerStyle={styles.leaderBoardView}
          data={[1]}
          keyExtractor={(_, index) => index?.toString()}
          renderItem={({ item, index }) => (
            <View key={index} style={styles.leaderBoardItem}>
              <FinalStandingTable data={playerData?.standing} />
            </View>
          )}
        />
      )}
    </View>
  );
};

export default FinalStandings;
