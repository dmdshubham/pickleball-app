import React, { useEffect, useState } from 'react';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AppDispatch } from '@redux/store';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  Fonts,
  FontSizes,
  letterCount,
  Opacity,
  Percentages,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  BracketBuilderEnum,
  MatchCompletedEnum,
  MatchStatusEnum,
  Status,
} from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import {
  patchUpdateScoreForMatches,
  setActiveMatchPoolIndex,
} from '@redux/reducers/bracketsSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { ShowGlobalToast } from '@utils/toastProvider';
import { errorMessage } from '@constants/errorMessage';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { UpdateScoreForMatesApiParams } from '../BracketPools/types';
import { RootStackParamList } from '../../../types/navigationTypes';
import EditableScoreCard from '../components/EditableScoreCard';
import { updateScoreStyles } from './styles';
import Text from '@components/Text';
import CommonAlertModal from '@components/CommonAlertModal';
import { t } from 'i18next';

interface UpdateMatchScoreTypeProp {
  poolId: string;
}
type UpdateMatchScoreRouteProp = RouteProp<
  RootStackParamList,
  'UpdateGameScore'
>;

type ScoreMappingKeys = 'one' | 'two' | 'three' | 'four' | 'five';
const UpdateGameScore = ({ poolId }: UpdateMatchScoreTypeProp) => {
  const dispatch = useDispatch<AppDispatch>();
  const route = useRoute<UpdateMatchScoreRouteProp>();
  const { matchInfo, currentTabIndex, isSingleRound, gameType } = route.params;
  const {
    getScoreFormatsList,
    scoreFormat,
    loading: isLoading,
  } = useGetBracketLookupField();
  useEffect(() => {
    getScoreFormatsList();
  }, []);
  const filterScoreFormat =
    scoreFormat &&
    scoreFormat?.filter(
      val => val.score_format_id === matchInfo.score_format_uuid,
    );

  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<{
    teamAWins: number;
    teamBWins: number;
  }>({
    teamAWins: 0,
    teamBWins: 0,
  });

  const [matchScores, setMatchScores] =
    useState<{ teamA: number; teamB: number }[]>();
  const [selectedOption, setSelectedOption] = useState<string>(
    BracketBuilderEnum.YES,
  );
  const [showWarning, setShowWarning] = useState<boolean>(false);
  const [showMultiGameWarning, setShowMultiGameWarning] =
    useState<boolean>(false);

  const winnerTeamId =
    results.teamAWins === results.teamBWins
      ? ''
      : results.teamAWins > results.teamBWins
        ? matchInfo.team_one_uuid
        : matchInfo.team_two_uuid;

  const loserTeamId =
    results.teamAWins === results.teamBWins
      ? ''
      : results.teamAWins > results.teamBWins
        ? matchInfo.team_two_uuid
        : matchInfo.team_one_uuid;

  const _handleUpdateScore = (completeFullMatch?: string) => {
    if (matchScores) {
      const scoreUpdateParams: UpdateScoreForMatesApiParams = {
        uuid: matchInfo.match_uuid,
        match_status:
          completeFullMatch === BracketBuilderEnum.YES
            ? MatchStatusEnum.COMPLETED_MATCH_STATUS
            : MatchStatusEnum.IN_PROGRESS_MATCH_STATUS, // Match completed status
        match_completed_type:
          completeFullMatch === BracketBuilderEnum.YES
            ? MatchCompletedEnum.PLAYED_MATCH_COMPLETED_TYPE
            : MatchCompletedEnum.MATCH_NOT_COMPLETED_TYPE, // Match complete type;
      };
      const gameKeys = [
        letterCount.one,
        letterCount.two,
        letterCount.three,
        letterCount.four,
        letterCount.five,
      ];

      matchScores.forEach((score, index) => {
        if (index < gameKeys.length) {
          const gameKey = gameKeys[index] as ScoreMappingKeys;
          scoreUpdateParams[`team_one_game_${gameKey}_score`] = score.teamA;
          scoreUpdateParams[`team_two_game_${gameKey}_score`] = score.teamB;
          // ✅ Add game status only if any team has a score > 0
          if (score.teamA > CountInt.count0 || score.teamB > CountInt.count0) {
            scoreUpdateParams[`game_${gameKey}_status`] = CountInt.count5;
          }
        }
      });
      const allRoundsHaveScores = matchScores.every(
        ({ teamA, teamB }) =>
          teamA > CountInt.count0 || teamB > CountInt.count0,
      );

      if (allRoundsHaveScores) {
        scoreUpdateParams.team_winner_uuid = winnerTeamId;
        scoreUpdateParams.team_loser_uuid = loserTeamId;
      }
      setLoading(true);
      dispatch(patchUpdateScoreForMatches(scoreUpdateParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let successMessage = res?.payload.message as string;
            ShowGlobalToast(successMessage, ToastEnumType.success);
            dispatch(setActiveMatchPoolIndex(currentTabIndex));
            goBack();
          }
        })
        .finally(() => setLoading(false));
    }
  };
  const _handleSaveButton = () => {
    if (!matchScores || matchScores.length === CountInt.count0) {
      ShowGlobalToast(
        errorMessage.PLEASE_ENTER_GAME_SCORE,
        ToastEnumType.warning,
      );
      return;
    }
    const scoreConfig = filterScoreFormat?.[CountInt.count0];
    const { max_score, win_difference, game_best, max_games } = scoreConfig;

    const isScoreExceeded = matchScores.some(
      ({ teamA, teamB }) => teamA > max_score || teamB > max_score,
    );
    if (isScoreExceeded) {
      max_games > CountInt.count1
        ? setShowMultiGameWarning(true)
        : setShowWarning(true);
      return;
    }
    const hasInvalidWinDiff = matchScores.some(({ teamA, teamB }) => {
      const bothTeamsScored =
        teamA > CountInt.count0 && teamB > CountInt.count0;
      return bothTeamsScored && Math.abs(teamA - teamB) < win_difference;
    });
    if (hasInvalidWinDiff) {
      max_games > CountInt.count1
        ? setShowMultiGameWarning(true)
        : setShowWarning(true);
      return;
    }

    const allRoundsHaveScores = matchScores.every(
      ({ teamA, teamB }) => teamA > CountInt.count0 || teamB > CountInt.count0,
    );
    if (allRoundsHaveScores) {
      const hasValidGameWins =
        results.teamAWins === game_best || results.teamBWins === game_best;
      if (!hasValidGameWins && isScoreExceeded) {
        max_games > CountInt.count1
          ? setShowMultiGameWarning(true)
          : setShowWarning(true);
      }
    }
    _handleUpdateScore(selectedOption);
  };
  return (
    <CommonSafeAreaView style={updateScoreStyles.safeAreaStyles}>
      {isLoading ? (
        <ActivityIndicatorComponent visible={isLoading} />
      ) : (
        <>
          <ActivityIndicatorComponent visible={loading} />
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={globalStyles.flex1}>
              <View style={updateScoreStyles.container}>
                <EditableScoreCard
                  scoreListContentContainer={[
                    updateScoreStyles.scoreListContainerStyle,
                    (isSingleRound ||
                      filterScoreFormat?.[CountInt.count0]?.max_games ===
                        CountInt.count2) &&
                      globalStyles.flex1,
                  ]}
                  listStyle={updateScoreStyles.scoreListStyle}
                  matchesScoreCard
                  gameType={gameType}
                  firstPlayerInfo={matchInfo?.player_one_info}
                  secondPlayerInfo={matchInfo?.player_two_info}
                  thirdPlayerInfo={matchInfo?.player_three_info}
                  fourthPlayerInfo={matchInfo?.player_four_info}
                  disabledPlayerButton
                  scoreEditable
                  scoreFormatId={matchInfo?.score_format_uuid}
                  roundScores={matchInfo?.scores}
                  disabledScoreClick
                  isUpdateScore={false}
                  style={updateScoreStyles.scoreCardStyle}
                  onScoreChange={score => setMatchScores(score)}
                  matchResults={result => setResults(result)}
                  showScoreFormat
                  topLeftText={t('Labels.brackets.match', {
                    number: matchInfo?.match_number,
                  })}
                />
                {/* {filterScoreFormat &&
                  filterScoreFormat?.[CountInt.count0]?.max_games >
                    CountInt.count1 && (
                    <View style={updateScoreStyles.completeEntireMatchWrapper}>
                      <Text
                        content="Labels.brackets.completeEntireMatch"
                        fontFamily={Fonts.workSansMedium}
                        fontSize={FontSizes.fontMedium1}
                        color={Color.white}
                      />
                      <View
                        style={
                          updateScoreStyles.completeEntireMatchButtonWrapper
                        }>
                        <Button
                          onPress={() => {
                            setSelectedOption(BracketBuilderEnum.YES);
                          }}
                          activeOpacity={Opacity.opacity7}
                          width={Percentages.percent48}
                          role={
                            selectedOption === BracketBuilderEnum.YES
                              ? ButtonRole.primarySelected
                              : ButtonRole.transparentContainerActiveGreen
                          }
                          color={Color.white}
                          title="Buttons.YES"
                        />
                        <Button
                          onPress={() => {
                            setSelectedOption(BracketBuilderEnum.NO);
                          }}
                          activeOpacity={Opacity.opacity7}
                          role={
                            selectedOption === BracketBuilderEnum.NO
                              ? ButtonRole.primarySelected
                              : ButtonRole.transparentContainerActiveGreen
                          }
                          width={Percentages.percent48}
                          color={Color.white}
                          title="Buttons.NO"
                        />
                      </View>
                    </View>
                  )} */}
              </View>
              <View style={updateScoreStyles.buttonRowWrapper}>
                <Button
                  onPress={goBack}
                  activeOpacity={Opacity.opacity7}
                  width={Percentages.percent48}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                  title="Buttons.CANCEL"
                />
                <Button
                  onPress={_handleSaveButton}
                  activeOpacity={Opacity.opacity7}
                  role={ButtonRole.primary}
                  width={Percentages.percent48}
                  color={Color.black}
                  title="Buttons.SAVE"
                />
              </View>
              <CommonAlertModal
                showBlurBackground
                isSheetVisible={showWarning}
                setSheetVisible={setShowWarning}
                content={'Labels.brackets.scoreFormatDoNotMatch'}
                contentStyle={updateScoreStyles.alertContentStyle}
                onPressFilledButton={() => {
                  setShowWarning(false);
                  setTimeout(() => {
                    _handleUpdateScore(selectedOption);
                  }, Timeout.timeout1Sec);
                }}
                onPressTransparentButton={() => setShowWarning(false)}
                filledButtonTitle="Buttons.CONTINUE_ANYWAY"
                buttonDirection={FlexDirection.column}
                blurBackgroundColor={Color.transparentGrey90Per}
              />
              <CommonAlertModal
                showBlurBackground
                isSheetVisible={showMultiGameWarning}
                setSheetVisible={setShowMultiGameWarning}
                content={'Labels.brackets.scoreConfirmation'}
                contentStyle={updateScoreStyles.scoreConfirmationTextStyle}
                onPressFilledButton={() => {
                  setShowMultiGameWarning(false);
                  setSelectedOption(BracketBuilderEnum.YES);
                  setTimeout(() => {
                    _handleUpdateScore(BracketBuilderEnum.YES);
                  }, Timeout.timeout1Sec);
                }}
                onPressTransparentButton={() => {
                  setShowMultiGameWarning(false);
                  setSelectedOption(BracketBuilderEnum.NO);
                  setTimeout(() => {
                    _handleUpdateScore(BracketBuilderEnum.NO);
                  }, Timeout.timeout1Sec);
                }}
                filledButtonTitle="Buttons.SAVE_AND_COMPLETE"
                transparentButtonTitle="Buttons.SAVE_AND_NOT_COMPLETE"
                buttonDirection={FlexDirection.column}
                blurBackgroundColor={Color.transparentGrey90Per}
                transparentButtonStyle={
                  updateScoreStyles.transparentButtonStyle
                }
                transparentButtonTitleStyle={
                  updateScoreStyles.transparentButtonTitleStyle
                }
              />
            </View>
          </TouchableWithoutFeedback>
        </>
      )}
    </CommonSafeAreaView>
  );
};

export default UpdateGameScore;
