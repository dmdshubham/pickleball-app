import React, { useEffect, useState } from 'react';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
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
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { Status } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { ShowGlobalToast } from '@utils/toastProvider';
import { errorMessage } from '@constants/errorMessage';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { RootStackParamList } from '../../../types/navigationTypes';
import EditableScoreCard from '../components/EditableScoreCard';
import { styles } from './styles';
import CommonAlertModal from '@components/CommonAlertModal';
import { RecordGameMatchUpdateScoreParams } from '../types';
import { useRecordGames } from '@redux/hooks/useRecordGames';

type UpdateRecordMatchScoreRouteProp = RouteProp<
  RootStackParamList,
  'UpdateRecordGameScore'
>;

type ScoreMappingKeys = 'one' | 'two' | 'three' | 'four' | 'five';
const UpdateRecordGameScore = () => {
  const route = useRoute<UpdateRecordMatchScoreRouteProp>();
  const { dispatch, updateRecordResultMatchScore } = useRecordGames();
  const { matchInfo, gameType } = route.params;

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

  const [matchScores, setMatchScores] =
    useState<{ teamA: number; teamB: number }[]>();
  const [showWarning, setShowWarning] = useState<boolean>(false);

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
            let successMessage = res?.payload.message as string;
            ShowGlobalToast(successMessage, ToastEnumType.success);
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
    _handleUpdateScore();
  };
  return (
    <CommonSafeAreaView style={styles.safeAreaStyles}>
      {isLoading ? (
        <ActivityIndicatorComponent visible={isLoading} />
      ) : (
        <>
          <ActivityIndicatorComponent visible={loading} />
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={globalStyles.flex1}>
              <View style={styles.container}>
                <EditableScoreCard
                  scoreListContentContainer={[
                    styles.scoreListContainerStyle,
                    (filterScoreFormat?.[CountInt.count0]?.max_games ===
                      CountInt.count2 ||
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
                />
              </View>
              <View style={styles.buttonRowWrapper}>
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
            </View>
          </TouchableWithoutFeedback>
        </>
      )}
    </CommonSafeAreaView>
  );
};

export default UpdateRecordGameScore;
