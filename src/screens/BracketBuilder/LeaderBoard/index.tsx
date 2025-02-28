import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';

import Button from '@components/Button';
import {
  ButtonRole,
  FlexDirection,
  Opacity,
  Percentages,
} from '@constants/common';
import CommonAlertModal from '@components/CommonAlertModal';
import { leaderBoardStyles } from '../styles';
import LeaderBoardTable from '../components/LeaderBoardTable';
import { useGetLeaderBoardData } from './hooks/useGetLeaderBoardData';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { BracketLeaderBoardParams } from '../types';

const LeaderBoard = ({ gameDayId, isOrganizer }: BracketLeaderBoardParams) => {
  const [showCompleteGameModal, setShowCompleteGameModal] =
    useState<boolean>(false);
  const [showConfirmationGameModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const [playerData, setPlayerData] = useState<Array<Object>>([]);
  const { getLeaderBoard, leaderBoardData, loading } = useGetLeaderBoardData();
  useEffect(() => {
    if (gameDayId) {
      getLeaderBoard(gameDayId);
    }
  }, []);

  useEffect(() => {
    const arrengePlayerData = async () => {
      const transformedData = {
        stats: leaderBoardData.stats.map(pool => ({
          title: pool.title,
          standing: pool.standing.map(player => ({
            id: player.rank.toString(),
            playerName1: player.player_one,
            playerName2: player.player_two,
            playerProfile1: player.player_one_pic,
            playerProfile2: player.player_two_pic,
            stat1: player.W || 0,
            stat2: player.L || 0,
            stat3: player.E || 0,
            stat4: player.A || 0,
            stat5: player.H || 0,
            stat6: player.PctP || 0,
            stat7: player.PctH || 0,
          })),
        })),
      };

      setPlayerData(transformedData);
    };
    arrengePlayerData();
  }, [leaderBoardData]);
  return (
    <View style={leaderBoardStyles.container}>
      <ActivityIndicatorComponent visible={loading} />
      <FlatList
        style={styles.leaderBoardContainer}
        contentContainerStyle={styles.leaderBoardView}
        data={playerData?.stats}
        renderItem={({ item, index }) => (
          <View key={index} style={styles.leaderBoardItem}>
            <LeaderBoardTable
              isDoubleTables={true}
              poolTitle={item.title}
              data={item.standing}
            />
          </View>
        )}
        keyExtractor={(item, index) => `${item.title}${index}`}
      />

      {isOrganizer && (
        <Button
          style={leaderBoardStyles.completeButtonStyle}
          activeOpacity={Opacity.opacity7}
          onPress={() => setShowCompleteGameModal(true)}
          width={Percentages.percent90}
          role={ButtonRole.primary}
          title="Buttons.COMPLETE"
        />
      )}
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showCompleteGameModal}
        setSheetVisible={setShowCompleteGameModal}
        content={'Labels.brackets.whatWouldYouLike'}
        onPressFilledButton={() => {
          setShowConfirmationModal(true);
          setShowCompleteGameModal(false);
        }}
        filledButtonTitle={'Labels.brackets.completeGameDay'}
        buttonDirection={FlexDirection.column}
        hideTransparentButton
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showConfirmationGameModal}
        setSheetVisible={setShowConfirmationModal}
        content={'Labels.brackets.allMatchedMarkedAsCompleted'}
        onPressFilledButton={() => {
          setShowConfirmationModal(false);
        }}
        onPressTransparentButton={() => setShowConfirmationModal(false)}
      />
    </View>
  );
};

export default LeaderBoard;
