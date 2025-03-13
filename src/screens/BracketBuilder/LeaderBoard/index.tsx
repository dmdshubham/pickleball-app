import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
 
import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
} from '@constants/common';
import CommonAlertModal from '@components/CommonAlertModal';
import {
  bracketBuilderStyles,
  gameCardStyles,
  leaderBoardStyles,
} from '../styles';
import LeaderBoardTable from '../components/LeaderBoardTable';
import { useGetLeaderBoardData } from './hooks/useGetLeaderBoardData';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { BracketLeaderBoardParams } from '../types';
import { useGameComplete } from './hooks/useGameComplete';
import { PickupGameStatusType } from '@enums/ENUM';
import Text from '@components/Text';
import { alertBox, rf } from '@utils/commonUtils';
import { useTranslation } from 'react-i18next';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import { useFocusEffect } from '@react-navigation/native';
 
const LeaderBoard = ({
  gameDayId,
  isOrganizer,
  gameId,
}: BracketLeaderBoardParams) => {
  const [showCompleteGameModal, setShowCompleteGameModal] =
    useState<boolean>(false);
  const [showConfirmationGameModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const [playerData, setPlayerData] = useState<Array<Object>>([]);
  const { getLeaderBoard, leaderBoardData, loading, clearLeaderBoard } =
    useGetLeaderBoardData();
  const {
    setGameComplete,
    gameComplete,
    clearGameComplete,
    loading: gameCompleteLoading,
  } = useGameComplete();
  const { getGameDayDetails, gameDayData } = usePickupGameDayDetail();
 
  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
    }, [gameId, gameDayId]),
  );
 
  const { t } = useTranslation();
  useEffect(() => {
    if (
      gameDayId &&
      (gameDayData?.Status === PickupGameStatusType.MatchStarted ||
        gameDayData?.Status === PickupGameStatusType.GameComplete)
    ) {
      getLeaderBoard(gameDayId);
    }
    return () => clearLeaderBoard();
  }, [gameDayData?.Status, gameDayId]);
 
  useEffect(() => {
    const arrangePlayerData = async () => {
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
    arrangePlayerData();
  }, [leaderBoardData]);
 
  useEffect(() => {
    if (
      isOrganizer &&
      gameComplete &&
      gameComplete?.status === PickupGameStatusType.GameComplete
    ) {
      alertBox({
        title: t('Labels.brackets.gameCompleted'),
        message: gameComplete?.message,
        onOkClick: () => getGameDayDetails(gameId, gameDayId),
      });
    }
    return () => clearGameComplete();
  }, [gameComplete]);
  const handleComplete = () => {
    setShowConfirmationModal(false);
    setGameComplete(gameDayId);
  };
 
  const gameEmptyList = () => {
    return (
      <View style={[gameCardStyles.listEmptyContainer, styles.emptyView]}>
        <Text
          style={bracketBuilderStyles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesToShowYet"
        />
      </View>
    );
  };
  return (
    <View style={leaderBoardStyles.container}>
      <ActivityIndicatorComponent visible={loading || gameCompleteLoading} />
      {!playerData && playerData?.stats?.length == CountInt.count0 ? (
        gameEmptyList()
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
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
      )}
      {isOrganizer &&
        gameDayData?.Status === PickupGameStatusType.MatchStarted && (
          <Button
            style={leaderBoardStyles.completeButtonStyle}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowCompleteGameModal(true)}
            width={Percentages.percent90}
            role={ButtonRole.primary}
            title="Buttons.COMPLETE_ALL_MATCHES"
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
          handleComplete();
        }}
        onPressTransparentButton={handleComplete}
      />
    </View>
  );
};
 
export default LeaderBoard;
 