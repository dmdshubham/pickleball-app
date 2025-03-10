import React, { useEffect, useState } from 'react';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AppDispatch } from '@redux/store';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  CountInt,
  letterCount,
  Opacity,
  Percentages,
  ToastEnumType,
} from '@constants/common';
import {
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
import { updateScoreStyles } from './styles';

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
  const { matchInfo, pickupGameDetails, currentTabIndex } = route.params;
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
  const { t } = useTranslation();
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

  const gameType =
    pickupGameDetails?.pickup_game?.format_id === CountInt.count7 ||
    pickupGameDetails?.pickup_game?.format_id === CountInt.count1
      ? BracketFormatEnum.DOUBLES
      : BracketFormatEnum.SINGLES;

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

  const _handleSaveButton = () => {
    if (!matchScores || matchScores.length === CountInt.count0) {
      ShowGlobalToast(
        errorMessage.PLEASE_ENTER_GAME_SCORE,
        ToastEnumType.warning,
      );
      return;
    }
    // Check if any score entry contains 0
    const isAnyScoreMissing = matchScores.some(
      score =>
        score.teamA === CountInt.count0 || score.teamB === CountInt.count0,
    );
    if (isAnyScoreMissing) {
      ShowGlobalToast(
        errorMessage.PLEASE_ENTER_ALL_THE_GAME_SCORES,
        ToastEnumType.warning,
      );
      return;
    }
    // Extract score validation rules
    const scoreConfig = filterScoreFormat?.[CountInt.count0];
    const { max_score, win_difference, game_best } = scoreConfig;
    // Validate scores against max_score and win_difference
    const isInvalidScore = matchScores.some(({ teamA, teamB }) => {
      const isScoreExceeded = teamA > max_score || teamB > max_score; // Check if any score exceeds max_score
      const hasValidWinDiff = Math.abs(teamA - teamB) >= win_difference; // Winner must have win_difference margin
      const hasMaxScoreReached = teamA === max_score || teamB === max_score; // At least one team must reach max_score
      return isScoreExceeded || !hasValidWinDiff || !hasMaxScoreReached; // Return true if any condition is invalid
    });
    if (isInvalidScore) {
      ShowGlobalToast(
        t('Labels.toast.maxAndWinDifferenceValidation', {
          max_score: max_score,
          win_difference: win_difference,
        }),
        ToastEnumType.warning,
      );
      return;
    }
    const hasValidGameWins =
      results.teamAWins === game_best || results.teamBWins === game_best;

    if (!hasValidGameWins) {
      ShowGlobalToast(
        t('Labels.toast.teamMustWinTotalGames', {
          game_best: game_best,
        }),
        ToastEnumType.warning,
      );
      return;
    }
    // Proceed with saving logic here

    const gameKeys = [
      letterCount.one,
      letterCount.two,
      letterCount.three,
      letterCount.four,
      letterCount.five,
    ]; // Mapping correct game keys
    const scoreUpdateParams: UpdateScoreForMatesApiParams = {
      uuid: matchInfo.match_uuid,
      match_status: MatchStatusEnum.COMPLETED_MATCH_STATUS, // Match completed status
      match_completed_type: MatchCompletedEnum.PLAYED_MATCH_COMPLETED_TYPE, // Match complete type
      team_winner_uuid: winnerTeamId,
      team_loser_uuid: loserTeamId,
    };
    matchScores.forEach((score, index) => {
      if (index < gameKeys.length) {
        const gameKey = gameKeys[index] as ScoreMappingKeys;
        scoreUpdateParams[`team_one_game_${gameKey}_score`] = score.teamA;
        scoreUpdateParams[`team_two_game_${gameKey}_score`] = score.teamB;
        scoreUpdateParams[`game_${gameKey}_status`] = CountInt.count5;
      }
    });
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
  };
  return (
    <CommonSafeAreaView style={updateScoreStyles.safeAreaStyles}>
      <ActivityIndicatorComponent visible={loading} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={globalStyles.flex1}>
          <View style={updateScoreStyles.container}>
            <EditableScoreCard
              scoreListContentContainer={[
                updateScoreStyles.scoreListContainerStyle,
                filterScoreFormat?.[CountInt.count0]?.max_games ===
                  CountInt.count1 && globalStyles.flex1,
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
              isUpdateScore={true}
              style={updateScoreStyles.scoreCardStyle}
              onScoreChange={score => setMatchScores(score)}
              matchResults={result => setResults(result)}
            />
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
        </View>
      </TouchableWithoutFeedback>
    </CommonSafeAreaView>
  );
};

export default UpdateGameScore;
