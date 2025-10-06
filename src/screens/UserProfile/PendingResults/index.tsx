import { useCallback, useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { FlatList } from 'react-native-gesture-handler';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import Text from '@components/Text';
import { createStyles, styles } from './styles';
import ResultScoreCard from './component/ResultScoreCard';
import usePendingResult from '@redux/hooks/usePendingResult';
import moment from 'moment';
import { pendingResultMatchModal } from '../../../models/pendingResultMatchModal';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  PlayerConfirmation,
  PlayerConfirmationPosition,
  PlayerConfirmationStatus,
} from '@enums/ENUM';
import usePendingResultStatus from '@redux/hooks/usePendingResultStatus';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import NoDataComponent from '@components/NoDataComponent';
import { CountInt, DateFormat } from '@constants/common';
import { DATE_FORMATS } from '@constants/formats';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import { SELECT_FORMAT } from '@constants/screens';
import { recordGameFormats } from '../../../data/DummyDataList';
import { useFocusEffect } from '@react-navigation/native';

const PendingResults = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const { pendingResultData, pendingResultLoading, getPendingResult } =
    usePendingResult();

  const { pendingResultStatusData, pendingResultStatusChange } =
    usePendingResultStatus();

  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  useEffect(() => {
    getScoreFormatsList();
  }, []);

  useFocusEffect(
    useCallback(() => {
      getPendingResult();
    }, [pendingResultStatusData]),
  );

  let updateMatchesData = pendingResultData
    ? pendingResultMatchModal(pendingResultData)
    : [];

  const onConfirmResult = (val: number, item: any) => {
    const playerUUID = userData?.uuid;
    const allPlayers = item?.allPlayerStatus;
    const myIndex = allPlayers.findIndex(
      player => player.userId === playerUUID,
    );
    let playerKey = '';

    switch (myIndex) {
      case CountInt.count0:
        playerKey = PlayerConfirmationPosition.TEAM_ONE_PLAYER_ONE;
        break;
      case CountInt.count1:
        playerKey = PlayerConfirmationPosition.TEAM_ONE_PLAYER_TWO;
        break;
      case CountInt.count2:
        playerKey = PlayerConfirmationPosition.TEAM_TWO_PLAYER_ONE;
        break;
      case CountInt.count3:
        playerKey = PlayerConfirmationPosition.TEAM_TWO_PLAYER_TWO;
        break;
      default:
        playerKey = PlayerConfirmationPosition.TEAM_ONE_PLAYER_ONE;
    }
    const data = {
      [playerKey]: val,
    };
    pendingResultStatusChange(item?.matchUUID, data);
  };

  return (
    <CommonSafeAreaView>
      <Header
        goBack={goBack}
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
        title="Buttons.BACK"
      />
      <ActivityIndicatorComponent visible={pendingResultLoading} />

      <View style={styles.listContainer}>
        <FlatList
          data={updateMatchesData}
          keyExtractor={item => item.matchUUID}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              <View style={styles.rowFlexSpace}>
                <Text
                  content={'Labels.brackets.pendingResults'}
                  style={styles.headText}
                />
                <TouchableOpacity onPress={() => navigate(SELECT_FORMAT, {
                  pickupGameOption: BracketBuilderEnum.RECORD_A_GAME,
                  listFormatData: recordGameFormats,
                })}>
                  <PluCircleIcon />
                </TouchableOpacity>
              </View>
              <Text
                content={'Labels.brackets.pendingResultsDesc'}
                style={styles.descText}
              />
              {pendingResultLoading ? null : (
                <Text
                  content={
                    updateMatchesData.length > 0
                      ? 'Labels.brackets.confirmScoreText'
                      : ''
                  }
                  style={[styles.descText, styles.marginTopL2]}
                />
              )}
            </View>
          }
          renderItem={({ item }) => {
            const myPlayerStatus = item?.allPlayerStatus.find(
              (player: { userId: string; status: string }) =>
                player.userId === userData?.uuid,
            );
            const myResponse =
              myPlayerStatus?.status ===
                PlayerConfirmationStatus.UNDEFINED_CONFIRMATION_STATUS
                ? PlayerConfirmation.NOT_CONFIRMED
                : PlayerConfirmation.CONFIRMED;
            const matchedScoreFormat = scoreFormat.find(
              format => format.score_format_id == item.score_format_id,
            );
            const maxScore = matchedScoreFormat
              ? matchedScoreFormat.max_score
              : CountInt.count0;
            return (
              <ResultScoreCard
                date={moment(item?.date_time).format(DATE_FORMATS.dddDDMMMM)}
                time={moment(item?.date_time).format(DateFormat.HH_MM_A)}
                location={item?.locationName}
                scores={item?.scores}
                team1={item?.team1}
                team2={item?.team2}
                myResponse={myResponse}
                myResponseStatus={myPlayerStatus?.status}
                maxScore={maxScore}
                onConfirmResult={(val: number) => onConfirmResult(val, item)}
                gameType={
                  item?.format_id == CountInt.count1
                    ? BracketFormatEnum.DOUBLES
                    : BracketFormatEnum.SINGLES
                }
              />
            );
          }}
          ListEmptyComponent={
            pendingResultLoading ? null : (
              <NoDataComponent noDataText="Labels.brackets.noPendingResults" />
            )
          }
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default PendingResults;
