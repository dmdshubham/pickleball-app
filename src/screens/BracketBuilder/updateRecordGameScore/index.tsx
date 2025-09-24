import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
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
import { BehaviourType, BracketFormatEnum, Status } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { ShowGlobalToast } from '@utils/toastProvider';
import { errorMessage } from '@constants/errorMessage';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { RootStackParamList } from '../../../types/navigationTypes';
import EditableScoreCard from '../components/EditableScoreCard';
import { createRecordGameScoreStyles } from './styles';
import CommonAlertModal from '@components/CommonAlertModal';
import { RecordGameMatchUpdateScoreParams } from '../types';
import { useRecordGames } from '@redux/hooks/useRecordGames';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isiOS } from '@constants/platform';

type UpdateRecordMatchScoreRouteProp = RouteProp<
  RootStackParamList,
  'UpdateRecordGameScore'
>;

type ScoreMappingKeys = 'one' | 'two' | 'three' | 'four' | 'five';
const UpdateRecordGameScore = () => {
  const route = useRoute<UpdateRecordMatchScoreRouteProp>();
  const { dispatch, updateRecordResultMatchScore } = useRecordGames();
  const { matchInfo, gameType } = route.params;
  const { theme } = useTheme();
  const styles = createRecordGameScoreStyles(theme);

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
      val => val.score_format_id === String(matchInfo.score_format_id),
    );

  const [loading, setLoading] = useState<boolean>(false);

  const [matchScores, setMatchScores] = useState<
    { teamA: number; teamB: number }[]
  >([]);
  const [results, setResults] = useState<{
    teamAWins: number;
    teamBWins: number;
  }>({
    teamAWins: 0,
    teamBWins: 0,
  });
  const [showWarning, setShowWarning] = useState<boolean>(false);
  const [showMultiGameWarning, setShowMultiGameWarning] =
    useState<boolean>(false);

  const gameBest = filterScoreFormat?.[CountInt.count0]?.game_best;
  const gamesWithScoresCount = matchScores.reduce((count, score) => {
    if (score.teamA !== CountInt.count0 || score.teamB !== CountInt.count0) {
      return count + CountInt.count1;
    }
    return count;
  }, CountInt.count0);

  const isButtonDisabled = gamesWithScoresCount < gameBest;

  const _handleUpdateScore = () => {
    if (matchScores) {
      const scoreUpdateParams: RecordGameMatchUpdateScoreParams = {
        uuid: matchInfo.match_uuid,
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
        }
      });
      setLoading(true);
      dispatch(updateRecordResultMatchScore(scoreUpdateParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let successMessage = 'Labels.toast.success';
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.High,
              ToastEnumType.modal,
            );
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
    _handleUpdateScore();
  };
  return (
    <CommonSafeAreaView>
      {isLoading ? (
        <ActivityIndicatorComponent visible={isLoading} />
      ) : (
        <KeyboardAvoidingView
          style={[globalStyles.flex1, globalStyles.marginTop16]}
          keyboardVerticalOffset={isiOS ? Spacing.xxSmall : Spacing.xxLarge3}
          behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
          <ActivityIndicatorComponent visible={loading} />
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={globalStyles.flex1}>
              <View style={styles.container}>
                <EditableScoreCard
                  scoreListContentContainer={[
                    styles.scoreListContainerStyle,
                    ((filterScoreFormat?.[CountInt.count0]?.max_games ===
                      CountInt.count2 &&
                      gameType !== BracketFormatEnum.SINGLES) ||
                      filterScoreFormat?.[CountInt.count0]?.max_games ===
                        CountInt.count1) &&
                      globalStyles.flex1,
                  ]}
                  listStyle={styles.scoreListStyle}
                  matchesScoreCard
                  gameType={gameType}
                  firstPlayerInfo={matchInfo?.player_one_info}
                  secondPlayerInfo={matchInfo?.player_two_info}
                  thirdPlayerInfo={matchInfo?.player_three_info}
                  fourthPlayerInfo={matchInfo?.player_four_info}
                  disabledPlayerButton
                  scoreEditable
                  scoreFormatId={String(matchInfo?.score_format_id)}
                  roundScores={matchInfo?.scores}
                  disabledScoreClick
                  isUpdateScore={false}
                  style={styles.scoreCardStyle}
                  onScoreChange={score => setMatchScores(score)}
                  showScoreFormat
                  matchResults={result => setResults(result)}
                  teamOneScoreAutoFocus
                />
                <View style={styles.buttonRowWrapper}>
                  <Button
                    onPress={goBack}
                    activeOpacity={Opacity.opacity7}
                    width={Percentages.percent48}
                    role={ButtonRole.transparentContainerYellow}
                    title="Buttons.CANCEL"
                    color={theme.colors.text}
                  />
                  <Button
                    disabled={isButtonDisabled}
                    onPress={_handleSaveButton}
                    activeOpacity={Opacity.opacity7}
                    role={
                      isButtonDisabled ? ButtonRole.default : ButtonRole.primary
                    }
                    width={Percentages.percent48}
                    title="Buttons.SAVE"
                  />
                </View>
              </View>
              <CommonAlertModal
                showBlurBackground
                isSheetVisible={showWarning}
                setSheetVisible={setShowWarning}
                content={'Labels.brackets.scoreFormatDoNotMatch'}
                contentStyle={styles.alertContentStyle}
                onPressFilledButton={() => {
                  setShowWarning(false);
                  setTimeout(() => {
                    _handleUpdateScore();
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
                contentStyle={styles.scoreConfirmationTextStyle}
                onPressFilledButton={() => {
                  setShowMultiGameWarning(false);
                  setTimeout(() => {
                    _handleUpdateScore();
                  }, Timeout.timeout1Sec);
                }}
                onPressTransparentButton={() => {
                  setShowMultiGameWarning(false);
                  setTimeout(() => {
                    _handleUpdateScore();
                  }, Timeout.timeout1Sec);
                }}
                filledButtonTitle="Buttons.SAVE_AND_COMPLETE"
                transparentButtonTitle="Buttons.SAVE_AND_NOT_COMPLETE"
                buttonDirection={FlexDirection.column}
                blurBackgroundColor={Color.transparentGrey90Per}
                transparentButtonStyle={styles.transparentButtonStyle}
                transparentButtonTitleStyle={styles.transparentButtonTitleStyle}
              />
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      )}
    </CommonSafeAreaView>
  );
};

export default UpdateRecordGameScore;
