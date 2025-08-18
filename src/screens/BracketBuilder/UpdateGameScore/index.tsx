import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AppDispatch } from '@redux/store';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  FlexDirection,
  letterCount,
  Opacity,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  BehaviourType,
  BracketBuilderEnum,
  BracketFormatEnum,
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
import { createUpdateScoreStyles } from './styles';
import CommonAlertModal from '@components/CommonAlertModal';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isAndroid } from '@constants/platform';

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
  const { theme } = useTheme();
  const updateScoreStyles = createUpdateScoreStyles(theme);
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

  const winnerTeamBId =
    results.teamAWins === results.teamBWins
      ? ''
      : results.teamAWins > results.teamBWins
        ? matchInfo.team_one_b_uuid
        : matchInfo.team_two_b_uuid;

  const loserTeamBId =
    results.teamAWins === results.teamBWins
      ? ''
      : results.teamAWins > results.teamBWins
        ? matchInfo.team_two_b_uuid
        : matchInfo.team_one_b_uuid;

  const isButtonDisabled = matchScores?.some(
    ({ teamA, teamB }) => teamA === 0 && teamB === 0,
  );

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
        scoreUpdateParams.team_winner_b_uuid = winnerTeamBId;
        scoreUpdateParams.team_loser_b_uuid = loserTeamBId;
      }
      setLoading(true);
      dispatch(patchUpdateScoreForMatches(scoreUpdateParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let successMessage = res?.payload.message as string;
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.Intermidiate,
              ToastEnumType.modal,
            );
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
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
      return;
    }
    const scoreConfig = filterScoreFormat?.[CountInt.count0];
    const { max_score, win_difference, game_best, max_games } = scoreConfig;

    const isScoreExceeded = matchScores.some(({ teamA, teamB }) => {
      const scoreDiff = Math.abs(teamA - teamB);
      const winningScore = Math.max(teamA, teamB);
      // If nobody scored, skip
      if (teamA === CountInt.count0 && teamB === CountInt.count0) return false;

      if (win_difference === CountInt.count1) {
        if (teamA === teamB) return false;
        if (winningScore !== max_score) return true;
        if (scoreDiff < CountInt.count1) return true;
      } else {
        if (teamA === teamB) return false;
        if (scoreDiff < win_difference) return true;
        if (teamA > max_score && scoreDiff > win_difference) return true;
        if (teamB > max_score && scoreDiff > win_difference) return true;
        if (winningScore < max_score) return true;
        return false;
      }
    });

    if (isScoreExceeded) {
      max_games > CountInt.count1
        ? setShowMultiGameWarning(true)
        : setShowWarning(true);
      return;
    }
    const isScoreEqual = matchScores.some(
      ({ teamA, teamB }) =>
        teamA > CountInt.count0 && teamB > CountInt.count0 && teamA === teamB,
    );

    if (isScoreEqual) {
      ShowGlobalToast(
        'Labels.toast.tiedMatchWarning',
        ToastEnumType.notice,
        Timeout.timeout0,
        ToastEnumType.modal,
      );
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
    <CommonSafeAreaView>
      {isLoading ? (
        <ActivityIndicatorComponent visible={isLoading} />
      ) : (
        <KeyboardAvoidingView
          style={globalStyles.flex1}
          keyboardVerticalOffset={
            isAndroid ? Spacing.xxLarge3 : Spacing.xxSmall
          }
          behavior={isAndroid ? BehaviourType.HEIGHT : BehaviourType.HEIGHT}>
          <ActivityIndicatorComponent visible={loading} />
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={globalStyles.flex1}>
              <View style={updateScoreStyles.container}>
                <EditableScoreCard
                  scoreListContentContainer={[
                    updateScoreStyles.scoreListContainerStyle,
                    gameType === BracketFormatEnum.DOUBLES &&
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
                  teamOneScoreAutoFocus={true}
                />
                <View style={updateScoreStyles.buttonRowWrapper}>
                  <Button
                    onPress={goBack}
                    activeOpacity={Opacity.opacity7}
                    width={Percentages.percent48}
                    role={ButtonRole.transparentContainerYellow}
                    title="Buttons.CANCEL"
                    titleStyle={updateScoreStyles.cancelStyle}
                  />
                  <Button
                    disabled={isButtonDisabled}
                    onPress={_handleSaveButton}
                    activeOpacity={Opacity.opacity7}
                    role={
                      isButtonDisabled ? ButtonRole.default : ButtonRole.primary
                    }
                    width={Percentages.percent48}
                    color={Color.black}
                    title="Buttons.SAVE"
                  />
                </View>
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
                    _handleUpdateScore(BracketBuilderEnum.NO);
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
        </KeyboardAvoidingView>
      )}
    </CommonSafeAreaView>
  );
};

export default UpdateGameScore;
