import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { GameInvitationsTypeProps } from '../../../../types/common';
import { pickupGameInvitations } from '@redux/reducers/gameRequestSlice';
import { PickupGameStatusType, Status } from '@enums/ENUM';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  LoaderSize,
  Opacity,
  Spacing,
} from '@constants/common';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import moment from 'moment';
import { ChevronDown, ChevronUp } from '@assets/images';
import { UserStatusComponent } from './UserStatusComponent';
import { createStyles } from './styles';
import { navigate } from '@utils/navUtils';
import { PLAYER_LIST } from '@constants/screens';
import { startCase } from 'lodash';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import RightChevron from '@assets/images/rightChevron';
import { useTheme } from '@styles/theme/ThemeProvider';

interface GameDayItemProps {
  uuid: string;
  start_time: string;
  status: string;
  user_status: string;
  is_waiting: boolean;
}

interface ScheduleGameDayProps {
  gameId?: string;
  upcomingDaysData?: GameDayItemProps[];
  onPressUpdate: (gameDayInfo: GameDayItemProps) => void;
  isOrganizer: boolean;
  disabled: boolean;
  scrollViewRef: any;
  isPrivateGame?: boolean;
}
export const ScheduleGameDayPicker = ({
  gameId,
  upcomingDaysData,
  onPressUpdate,
  isOrganizer,
  disabled,
  scrollViewRef,
  isPrivateGame,
}: ScheduleGameDayProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { gameInvitations, setGameInvitationsData } = useGameRequest();
  const [scheduleGameDayStatus, setScheduleGameDayStatus] =
    useState<GameInvitationsTypeProps>();
  const [selectedIndexes, setSelectedIndexes] = useState<string[]>([]);
  const [loadingIndexes, setLoadingIndexes] = useState<{
    [key: number]: boolean;
  }>({});
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );

  useEffect(() => {
    if (gameInvitations) {
      setScheduleGameDayStatus(gameInvitations);
    }
  }, [gameInvitations]);

  const _handleScheduleGameSelection = useCallback(
    (game_id: string, game_day_id: string, index: number) => {
      setLoadingIndexes(prev => ({ ...prev, [index]: true }));
      dispatch(
        pickupGameInvitations({
          gameDayId: game_day_id,
          gameId: game_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGameInvitationsData(res.payload as GameInvitationsTypeProps);
            if (toggleViewRef.current && scrollViewRef.current) {
              toggleViewRef.current.measureLayout(
                scrollViewRef.current.getInnerViewNode(),
                (x, y) => {
                  scrollViewRef.current?.scrollTo({ y, animated: true });
                },
              );
            }
          }
        })
        .finally(() =>
          setLoadingIndexes(prev => ({ ...prev, [index]: false })),
        );
    },
    [dispatch],
  );

  const scheduleDayStatusArray = scheduleGameDayStatus
    ? Object.entries(scheduleGameDayStatus?.response?.player_status).map(
        ([status, data]) => ({
          status,
          list: data.list || [],
          count: data.count || CountInt.count0,
        }),
      )
    : [];

  const toggleGameId = (id: string) => {
    setSelectedIndexes(prevId =>
      prevId.includes(id) ? prevId.filter(i => i !== id) : [...prevId, id],
    );
  };

  const toggleViewRef = useRef<View>(null);

  return (
    <>
      {upcomingDaysData?.map((gameDayItem, index) => {
        const hideStatusButton =
          gameDayItem.status === PickupGameStatusType.GameComplete ||
          gameDayItem.status === PickupGameStatusType.MatchStarted ||
          gameDayItem.status === PickupGameStatusType.OptIn ||
          gameDayItem.status === PickupGameStatusType.PoolsCreated;
        return (
          <View key={index + gameDayItem.uuid}>
            <TouchableOpacity
              activeOpacity={Opacity.opacity9}
              onPress={() => {
                toggleGameId(gameDayItem?.uuid);
                if (gameId) {
                  _handleScheduleGameSelection(
                    gameId,
                    gameDayItem?.uuid,
                    index,
                  );
                }
              }}
              style={styles.touchableRowContainer}>
              <View style={globalStyles.flex1}>
                <Text
                  lineHeight={Spacing.large3}
                  fontSize={FontSizes.fontMedium1}
                  fontFamily={Fonts.workSansMedium}
                  content={moment(gameDayItem?.start_time).format(
                    DateFormat.dddd_MMMM_DD,
                  )}
                />
              </View>
              {selectedIndexes.includes(gameDayItem.uuid) ? (
                <ChevronUp strokeWidth={CountInt.count2} />
              ) : (
                <ChevronDown strokeWidth={CountInt.count2} />
              )}
            </TouchableOpacity>
            {selectedIndexes.includes(gameDayItem.uuid) && (
              <View ref={toggleViewRef} style={styles.childrenWrapper}>
                {loadingIndexes[index] ? (
                  <ActivityIndicator
                    size={LoaderSize.Small}
                    color={Color.white}
                  />
                ) : (
                  <>
                    {!disabled && (
                      <UserStatusComponent
                        onPressUpdate={() => onPressUpdate(gameDayItem)}
                        userStatus={gameDayItem.user_status}
                        userData={userData}
                        style={styles.userStatusRowContainerStyle}
                        isShowUpdateButton={!hideStatusButton}
                      />
                    )}
                    {scheduleDayStatusArray?.map((val, idx) => (
                      <TouchableOpacity
                        disabled={disabled}
                        key={idx}
                        activeOpacity={Opacity.opacity9}
                        onPress={() => {
                          setSelectedIndexes([]);
                          navigate(PLAYER_LIST, {
                            statusInfo: val,
                            gameDayDate: gameDayItem?.start_time,
                            gameId: gameId,
                            gameDayId: gameDayItem.uuid,
                            isWaiting: gameDayItem.is_waiting,
                            isOrganizer: isOrganizer,
                            hideStatusButton: hideStatusButton,
                          });
                        }}
                        style={styles.playerRowContainer}>
                        <View style={globalStyles.flex1}>
                          <Text
                            fontSize={FontSizes.fontMedium1}
                            fontFamily={Fonts.workSansMedium}
                            content={startCase(val?.status)}
                            style={styles.statusTextStyle}
                          />
                        </View>
                        <Text
                          style={styles.countTextStyle}
                          fontSize={FontSizes.fontMedium1}
                          fontFamily={Fonts.workSansMedium}
                          content={String(val?.count)}
                        />
                        <RightChevron
                          size={IconSize.medium3}
                          color={Color.white}
                        />
                      </TouchableOpacity>
                    ))}
                  </>
                )}
              </View>
            )}
          </View>
        );
      })}
    </>
  );
};
