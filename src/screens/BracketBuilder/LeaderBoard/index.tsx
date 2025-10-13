import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';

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
  Spacing,
  Timeout,
} from '@constants/common';
import CommonAlertModal from '@components/CommonAlertModal';
import { leaderBoardStyles } from '../styles';
import LeaderBoardTable from '../components/LeaderBoardTable';
import { useGetLeaderBoardData } from './hooks/useGetLeaderBoardData';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { BracketLeaderBoardParams } from '../types';
import { useGameComplete } from './hooks/useGameComplete';
import {
  BracketBuilderEnum,
  LeaderBoardTableEnums,
  PickupGameStatusType,
  Status,
} from '@enums/ENUM';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import { useFocusEffect } from '@react-navigation/native';
import { t } from 'i18next';

interface TitleInfoComponentProps {
  titleFullForm?: string;
  titleDescription: string;
  isPoolDescription?: boolean;
}
const TitleInfoComponent = ({
  titleFullForm = '',
  titleDescription,
  isPoolDescription,
}: TitleInfoComponentProps) => {
  return (
    <View>
      <Text
        fontFamily={Fonts.workSansSemiBold}
        fontSize={FontSizes.fontMedium3}
        lineHeight={Spacing.large3}
        content={titleFullForm}
      />
      <Text
        fontFamily={Fonts.interRegular}
        fontSize={FontSizes.fontMedium1}
        lineHeight={Spacing.large3}
        content={titleDescription}
        style={isPoolDescription ? {} : styles.columnDesTextInfo}
      />
    </View>
  );
};

const LeaderBoard = ({
  gameDayId,
  isOrganizer,
  gameId,
  setActiveTabId,
}: BracketLeaderBoardParams) => {
  const [showCompleteGameModal, setShowCompleteGameModal] =
    useState<boolean>(false);
  const [showConfirmationGameModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const [playerData, setPlayerData] = useState<Array<Object>>([]);
  const [isLoading, setIsLoading] = useState<boolean>();
  const [showTitleDescription, setShowTitleDescription] =
    useState<boolean>(false);
  const [columnTitle, setColumnTitle] = useState<string>('');
  const { getLeaderBoard, leaderBoardData, loading, clearLeaderBoard } =
    useGetLeaderBoardData();
  const { patchGameCompleteCall, dispatch } = useGameComplete();
  const { getGameDayDetails, gameDayData } = usePickupGameDayDetail();
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
    }, [gameId, gameDayId]),
  );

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
        stats: leaderBoardData.stats
          .filter(val => val.standing !== null)
          .map(pool => ({
            title: pool.title,
            standing: pool.standing.map(player => ({
              id: player.rank.toString(),
              uuid: player.player_one_uuid,
              uuid2:player.player_two_uuid,
              playerName1: player.player_one,
              playerName2: player.player_two,
              playerProfile1: player.player_one_pic,
              playerProfile2: player.player_two_pic,
              stat1: player?.w_percent,
              stat2: `${player.W} - ${player.L}\n${player.wl}`,
              stat3: player.H,
              stat4: player.PctP,
              stat5: player.PctH,
              stat6: `${player.E} - ${player.A}\n${player.ea}`,
              viewable: player.viewable,
            })),
          })),
      };

      setPlayerData(transformedData);
    };
    arrangePlayerData();
  }, [leaderBoardData]);

  const handleComplete = () => {
    setShowConfirmationModal(false);
    setTimeout(() => {
      _handleGameDayComplete(gameDayId);
    }, Timeout.timeout100);
  };

  const _handleGameDayComplete = useCallback(
    (game_day_id: string) => {
      setIsLoading(true);
      dispatch(patchGameCompleteCall(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            setActiveTabId(BracketBuilderEnum.FINAL);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );

  const gameEmptyList = () => {
    return (
      <View style={[styles.listEmptyContainer, styles.emptyView]}>
        <Text
          style={styles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesToShowYet"
        />
      </View>
    );
  };
  const renderTitleDescription = () => {
    let translateTitle = t(columnTitle);
    if (translateTitle === LeaderBoardTableEnums.POOL) {
      return (
        <TitleInfoComponent
          titleFullForm=""
          titleDescription="Labels.brackets.poolDescription"
          isPoolDescription
        />
      );
    } else if (translateTitle === LeaderBoardTableEnums.WIN_PERCENT) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.winPercentage"
          titleDescription="Labels.brackets.winPercentInfo"
        />
      );
    } else if (translateTitle === LeaderBoardTableEnums.WIN_LOSE) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.winsAndLoses"
          titleDescription="Labels.brackets.winLoseInfo"
        />
      );
    } else if (translateTitle === LeaderBoardTableEnums.HEAD_TO_HEAD) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.headToHead"
          titleDescription="Labels.brackets.headToHeadInfo"
        />
      );
    } else if (translateTitle === LeaderBoardTableEnums.POINT_DIFF_PERCENT) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.pointDiffPercentage"
          titleDescription="Labels.brackets.pointDiffPercentageInfo"
        />
      );
    } else if (translateTitle === LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.headToHeadPercentage"
          titleDescription="Labels.brackets.headToHeadPercentageInfo"
        />
      );
    } else if (translateTitle === LeaderBoardTableEnums.EARNED_AGAINST) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.earnedAndAgainst"
          titleDescription="Labels.brackets.earnedAndAgainstInfo"
        />
      );
    }
  };
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      getLeaderBoard(gameDayId);
      setRefreshing(false);
    }, Timeout.timeout1Sec);
  };
  return (
    <View style={leaderBoardStyles.container}>
      <ActivityIndicatorComponent visible={loading || isLoading} />
      {!playerData && playerData?.stats?.length == CountInt.count0 ? (
        gameEmptyList()
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl onRefresh={onRefresh} refreshing={refreshing} />
          }
          style={styles.leaderBoardContainer}
          contentContainerStyle={styles.leaderBoardView}
          data={playerData?.stats}
          renderItem={({ item, index }) => (
            <View key={index} style={styles.leaderBoardItem}>
              <LeaderBoardTable
                isDoubleTables={
                  gameDayData?.FormatID === CountInt.count1 ? true : false
                }
                poolTitle={item.title}
                data={item.standing}
                onPressColumnTitle={val => {
                  setColumnTitle(val);
                  setShowTitleDescription(true);
                }}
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
        filledButtonTitle={'Buttons.COMPLETE_AND_START_PLAYOFF'}
        buttonDirection={FlexDirection.column}
        hideTransparentButton
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
        filledButtonStyle={styles.completeAndPlayOffBtn}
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
        onPressTransparentButton={() => setShowConfirmationModal(false)}
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
      />
      <CommonAlertModal
        hideFilledButton
        transparentButtonTitle="Buttons.CLOSE"
        onPressTransparentButton={() => setShowTitleDescription(false)}
        isSheetVisible={showTitleDescription}
        setSheetVisible={setShowTitleDescription}
        showBlurBackground
        buttonDirection={FlexDirection.column}
        buttonContainerStyle={
          t(columnTitle) === LeaderBoardTableEnums.POOL
            ? styles.buttonMargins
            : {}
        }
        blurBackgroundColor={Color.velvetSmoke60Per}
        content={columnTitle}>
        {renderTitleDescription()}
      </CommonAlertModal>
    </View>
  );
};

export default LeaderBoard;
