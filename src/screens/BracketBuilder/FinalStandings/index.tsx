import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';

import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { fetchFinalStandings } from '@redux/reducers/bracketsSlice';
import {
  BracketBuilderEnum,
  LeaderBoardTableEnums,
  PickupGameStatusType,
  Status,
} from '@enums/ENUM';
import {
  FinalStandingsDataProps,
  leaderBoardPlayerDataTypeProps,
} from '../../../types/common';
import { createFinalStandingsStyles } from './styles';
import { leaderBoardStyles } from '../styles';
import FinalStandingTable from '../components/FinalStandingTable';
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
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import CommonAlertModal from '@components/CommonAlertModal';
import { t } from 'i18next';
import Text from '@components/Text';
import Button from '@components/Button';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import { usePickupGames } from '@redux/hooks/usePickupGames';
import { useGameComplete } from '../LeaderBoard/hooks/useGameComplete';
import { useTheme } from '@styles/theme/ThemeProvider';

interface FinalStandingsPropTypes {
  gameDayId?: string;
  isKotcDuprMatch?: boolean;
  isOrganizer?: boolean;
  gameId?: string;
  setActiveTabId: React.Dispatch<React.SetStateAction<TabId>>;
}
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
        style={
          isPoolDescription
            ? {}
            : createFinalStandingsStyles(useTheme().theme).columnDesTextInfo
        }
      />
    </View>
  );
};

const FinalStandings = ({
  gameDayId,
  isKotcDuprMatch,
  isOrganizer,
  gameId,
  setActiveTabId,
}: FinalStandingsPropTypes) => {
  const dispatch = useDispatch<AppDispatch>();
  const { getGameDayDetails, gameDayData } = usePickupGameDayDetail();
  const {
    startAnotherKotcRound,
    fetchKotcDuprMatches,
    fetchPoolIdAndSize,
    matchesPools,
  } = usePickupGames();
  const { patchGameCompleteCall } = useGameComplete();
  const isFocused = useIsFocused();
  const [finalStandingsData, setFinalStandingsData] =
    useState<FinalStandingsDataProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [showTitleDescription, setShowTitleDescription] =
    useState<boolean>(false);
  const [playerData, setPlayerData] =
    useState<leaderBoardPlayerDataTypeProps>();
  const [columnTitle, setColumnTitle] = useState<string>('');
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [openCompletedModal, setOpenCompletedModal] = useState<boolean>(false);
  const [openNewRoundModal, setOpenNewRoundModal] = useState<boolean>(false);
  const [openCompleteGameModal, setOpenCompleteGameModal] =
    useState<boolean>(false);
  const { theme } = useTheme();
  const styles = createFinalStandingsStyles(theme);

  useEffect(() => {
    if (gameDayId && isFocused) {
      _handleFinalStandings(gameDayId);
      fetchPoolIdAndSize(gameDayId);
    }
  }, [gameDayId && isFocused]);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
    }, [gameId, gameDayId]),
  );

  const _handleFinalStandings = useCallback(
    (game_day_id: string) => {
      setLoading(true);
      dispatch(fetchFinalStandings(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setFinalStandingsData(res.payload as FinalStandingsDataProps);
          }
        })
        .finally(() => {
          setLoading(false);
          setRefreshing(false);
        });
    },
    [dispatch],
  );

  useEffect(() => {
    const arrangePlayerData = async () => {
      const transformedData = {
        standing: finalStandingsData?.results?.system_standings_final.map(
          player =>
            !isKotcDuprMatch
              ? {
                  id: player?.id,
                  uuid: player.player_one_uuid,
                  uuid2: player.player_two_uuid,
                  playerName: player?.player_one_name,
                  playerName2: player?.player_two_name,
                  playerProfile: player?.player_one_pic,
                  playerProfile2: player.player_two_pic,
                  stat1: player?.points,
                  stat2: player?.w_percent,
                  stat3: `${player.wins} - ${player.losses}\n${player.wl}`,
                  stat4: player.head_to_head_wins,
                  stat5: player.points_differential,
                  stat6: player.head_to_head_points_differential,
                  stat7: `${player.points_earned} - ${player.points_against}\n${player.ea}`,
                  viewable: player.viewable,
                }
              : {
                  id: player?.id,
                  uuid: player.player_one_uuid,
                  uuid2: player.player_two_uuid,
                  playerName: player?.player_one_name,
                  playerName2: player?.player_two_name,
                  playerProfile: player?.player_one_pic,
                  playerProfile2: player.player_two_pic,
                  stat1: player?.pool_name,
                  stat2: player?.w_percent,
                  stat3: `${player.wins} - ${player.losses}\n${player.wl}`,
                  stat4: player.head_to_head_wins,
                  stat5: player.points_differential,
                  stat6: player.head_to_head_points_differential,
                  stat7: `${player.points_earned} - ${player.points_against}\n${player.ea}`,
                  viewable: player.viewable,
                },
        ),
      };
      setPlayerData(transformedData);
    };
    arrangePlayerData();
  }, [finalStandingsData]);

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
    } else if (translateTitle === LeaderBoardTableEnums.C_PTS) {
      return (
        <TitleInfoComponent
          titleFullForm="Labels.brackets.courtPoints"
          titleDescription="Labels.brackets.cPointsDescription"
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
          titleDescription={
            !isKotcDuprMatch
              ? 'Labels.brackets.headToHeadKotcInfo'
              : 'Labels.brackets.headToHeadInfo'
          }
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
      if (gameDayId) {
        _handleFinalStandings(gameDayId);
      }
    }, Timeout.timeout1Sec);
  };
  const _handleStartNewRound = useCallback(
    (game_day_id: string) => {
      setLoading(true);
      dispatch(startAnotherKotcRound(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            fetchKotcDuprMatches(game_day_id, false);
            setActiveTabId(BracketBuilderEnum.MATCHES);
          }
        })
        .finally(() => setLoading(false));
    },
    [dispatch],
  );
  const _handleGameDayComplete = useCallback(
    (game_day_id: string) => {
      setLoading(true);
      dispatch(patchGameCompleteCall(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            setActiveTabId(BracketBuilderEnum.FINAL);
          }
        })
        .finally(() => setLoading(false));
    },
    [dispatch],
  );
  const numberOfPools = matchesPools?.pools?.length;

  return (
    <View style={leaderBoardStyles.container}>
      {loading ? (
        <ActivityIndicatorComponent
          style={styles.indicatorBgColor}
          withModal={false}
          visible={loading}
        />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl onRefresh={onRefresh} refreshing={refreshing} />
          }
          style={styles.leaderBoardContainer}
          contentContainerStyle={styles.leaderBoardView}
          data={[1]}
          keyExtractor={(_, index) => index?.toString()}
          renderItem={({ item, index }) => (
            <View key={index} style={styles.leaderBoardItem}>
              <FinalStandingTable
                data={playerData?.standing}
                onPressColumnTitle={val => {
                  setColumnTitle(val);
                  setShowTitleDescription(true);
                }}
                isKotcDupr={isKotcDuprMatch}
                hidePoolColumn={numberOfPools === CountInt.count1}
                isDoublesTable={
                  gameDayData?.FormatID === CountInt.count1 ? true : false
                }
              />
            </View>
          )}
        />
      )}
      {!isKotcDuprMatch &&
        isOrganizer &&
        gameDayData?.Status === PickupGameStatusType.MatchStarted && (
          <Button
            style={leaderBoardStyles.completeButtonStyle}
            activeOpacity={Opacity.opacity7}
            onPress={() => setOpenCompletedModal(true)}
            width={Percentages.percent90}
            role={ButtonRole.primary}
            title="Buttons.COMPLETE"
          />
        )}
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
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompletedModal}
        setSheetVisible={setOpenCompletedModal}
        content={'Labels.brackets.whatWouldYouLike'}
        onPressFilledButton={() => {
          setOpenCompletedModal(false);
          setOpenNewRoundModal(true);
        }}
        onPressTransparentButton={() => {
          setOpenCompletedModal(false);
          setOpenCompleteGameModal(true);
        }}
        filledButtonTitle={'Labels.brackets.completeStartNewRound'}
        transparentButtonTitle={'Labels.brackets.completeGameDay'}
        buttonDirection={FlexDirection.column}
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openNewRoundModal}
        setSheetVisible={setOpenNewRoundModal}
        content={'Labels.brackets.startNewRoundAlertMessage'}
        onPressFilledButton={() => {
          setOpenNewRoundModal(false);
          setTimeout(() => {
            _handleStartNewRound(gameDayData?.UUID);
          }, Timeout.timeout150);
        }}
        onPressTransparentButton={() => setOpenNewRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompleteGameModal}
        setSheetVisible={setOpenCompleteGameModal}
        content={'Labels.brackets.completeGameDayAlertMessage'}
        onPressFilledButton={() => {
          setOpenCompleteGameModal(false);
          setTimeout(() => {
            _handleGameDayComplete(gameDayId);
          }, Timeout.timeout100);
        }}
        contentStyle={styles.whatWouldYouTextStyle}
        onPressTransparentButton={() => setOpenCompleteGameModal(false)}
        blurBackgroundColor={Color.transparentGrey90Per}
      />
    </View>
  );
};

export default FinalStandings;
