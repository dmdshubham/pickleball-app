import { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  GestureHandlerRootView,
  Swipeable,
} from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

import Text from '@components/Text';
import {
  BorderWidth,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Spacing,
  Width,
} from '@constants/common';
import { Status, updateStatusApiEnum } from '@enums/ENUM';
import { GameDayTypeProps } from '@screens/BracketBuilder/types';
import { pickupGameInvitations } from '@redux/reducers/gameRequestSlice';
import { AppDispatch, RootState } from '@redux/store';
import {
  GameInvitationsTypeProps,
  GetPickupGameTypes,
  GroupLocation,
} from '../../../../types/common';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import {
  CHAT_USER_DEFAULT_PIC,
  CrownHostIcon,
  MessageIcon,
  PencilIcon,
  VerticalDotsIcon,
} from '@assets/images';
import { navigate } from '@utils/navUtils';
import { EXIST_PLAYER_EDIT } from '@constants/screens';
interface GameDetailsScheduleInfoProps {
  hideScheduleTab?: boolean;
  gameDetails: GetPickupGameTypes | null;
  currentGameDayInfo?: GameDayTypeProps;
  scheduleGameDays?: {
    uuid: string;
    start_time: string;
    status: string;
    user_status: string;
    is_waiting: boolean;
  }[];
  onPressUpdate: (val: {
    uuid: string;
    start_time: string;
    status: string;
    user_status: string;
    is_waiting: boolean;
  }) => void;
  isOrganizer: boolean;
  disabled: boolean;
  scrollViewRef: any;
  isFocused?: boolean;
  nextGameDay?: {
    uuid: string;
    start_time: string;
    status: string;
    user_status: string;
    is_waiting: boolean;
  };
  isPastGameDay?: boolean;
  locationDescription?: GroupLocation;
  organizerInfo?: {
    organizer_uuid: string;
    organizer_game_id: string;
    organizer_email: string;
    organizer_first_name: string;
    organizer_last_name: string;
    organizer_handle: null | string;
    organizer_profile_image: string;
  };
}
interface PlayerStatusRowProps {
  title: string;
  playerCount: string;
  onPressInfoPlayerStatus: () => void;
  disabled: boolean;
  selected?: boolean;
  maxPlayers?: number;
}

interface FilterListTypeProps {
  count: number;
  list: {
    email: string;
    first_name: string;
    handle: string | null;
    last_name: string;
    profile_image: string;
    status: string;
    uuid: string;
  }[];
}

const PlayerStatusRow = ({
  title,
  playerCount,
  onPressInfoPlayerStatus,
  disabled,
  selected,
  maxPlayers,
}: PlayerStatusRowProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPressInfoPlayerStatus}
      activeOpacity={Opacity.opacity9}
      style={[
        styles.playerRowContainer,
        selected && styles.selectedBackground,
      ]}>
      <Text
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        content={title}
        style={styles.statusTextStyle}
      />
      <Text
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        content={
          title === 'Buttons.YES' && maxPlayers !== -CountInt.count1
            ? ` (${playerCount} of ${maxPlayers})`
            : ` (${playerCount})`
        }
        style={styles.countTextStyle}
      />
    </TouchableOpacity>
  );
};

const GameDetailsScheduleInfo = ({
  hideScheduleTab = false,
  gameDetails,
  currentGameDayInfo,
  scheduleGameDays,
  onPressUpdate,
  isOrganizer,
  disabled,
  scrollViewRef,
  isFocused,
  isPastGameDay,
  locationDescription,
  organizerInfo,
}: GameDetailsScheduleInfoProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const [selectedTab, setSelectedTab] = useState<string>(
    updateStatusApiEnum.playing,
  );
  const [gameInvitationsInfo, setGameInvitationsInfo] =
    useState<GameInvitationsTypeProps>();

  const { t } = useTranslation();
  const swipeableRef = useRef<Array<Swipeable | null>>([]);

  useEffect(() => {
    if (
      isFocused &&
      currentGameDayInfo?.UUID &&
      currentGameDayInfo?.PickupGameUUID
    ) {
      _handleGameInvitations();
    }
  }, [isFocused]);

  const _handleGameInvitations = useCallback(() => {
    dispatch(
      pickupGameInvitations({
        gameDayId: currentGameDayInfo?.UUID,
        gameId: currentGameDayInfo?.PickupGameUUID,
      }),
    )
      .then(res => {
        if (res.meta.requestStatus === Status.FULLFILLED) {
          setGameInvitationsInfo(res.payload as GameInvitationsTypeProps);
        }
      })
      .finally(() => {});
  }, [dispatch, currentGameDayInfo?.UUID, currentGameDayInfo?.PickupGameUUID]);

  useEffect(() => {
    if (currentGameDayInfo?.UUID || currentGameDayInfo?.user_status) {
      _handleGameInvitations();
    }
  }, [currentGameDayInfo?.UUID, currentGameDayInfo?.user_status]);

  const playerStatusArray = gameInvitationsInfo
    ? Object.entries(gameInvitationsInfo?.response?.player_status).map(
        ([status, data]) => ({
          status,
          list: data.list || [],
          count: data.count || CountInt.count0,
        }),
      )
    : [];

  const filterPlayerStatus = (status: string) => {
    if (gameInvitationsInfo) {
      return Object.entries(gameInvitationsInfo?.response?.player_status)
        .filter(([key]) => key === status) // Keep only the matching key
        .reduce((acc, [key, value]) => ({ ...acc, ...value }), {});
    }
  };

  const filteredStatus: FilterListTypeProps = filterPlayerStatus(selectedTab);

  const renderTabTitle = (status: string) => {
    console.log('status', status);

    switch (status) {
      case updateStatusApiEnum.playing:
        return 'Buttons.YES';
      case updateStatusApiEnum.notPlaying:
        return 'Buttons.NO';
      case updateStatusApiEnum.waitlist:
        return 'Buttons.WAIT';
      case updateStatusApiEnum.no_replay:
        return 'Buttons.NO_REPLAY';
      default:
        return;
    }
  };

  const handleEditTier = (item: any) => {
    navigate(EXIST_PLAYER_EDIT, {
      item: item,
    });
  };

  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>,
    item: any,
  ) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [
          { translateX: drag.value + Width.width87 * CountInt.count2 },
        ],
      };
    });
    return (
      <Reanimated.View style={[styles.swipeRowWrapper, styleAnimation]}>
        <TouchableOpacity
          onPress={() => {}}
          activeOpacity={Opacity.opacity7}
          style={styles.swipeRightButton}>
          <MessageIcon
            color={Color.transparent}
            strokeWidth={BorderWidth.extraSmall2}
            stroke={Color.green}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleEditTier(item)}
          activeOpacity={Opacity.opacity7}
          style={styles.swipeRightEditButton}>
          <PencilIcon />
        </TouchableOpacity>
      </Reanimated.View>
    );
  };

  const itemSeparatorComponent = () => <View style={styles.itemSeparator} />;

  const openRightSwipe = (index: number) => {
    const ref = swipeableRef.current[index];
    if (ref) {
      ref?.openRight();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleButtonStyle}>
        <Text
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansSemiBold}
          content={'Labels.brackets.playerList'}
          lineHeight={Spacing.large3}
        />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.infoTabContainer}>
          {playerStatusArray?.map((val, idx) => (
            <PlayerStatusRow
              disabled={disabled}
              onPressInfoPlayerStatus={() => {
                setSelectedTab(val.status);
              }}
              key={idx}
              playerCount={String(val?.count)}
              title={renderTabTitle(val?.status)}
              selected={selectedTab === val?.status}
              maxPlayers={gameDetails?.max_players}
            />
          ))}
        </View>
      </ScrollView>
      <FlatList
        data={filteredStatus?.list} // FOR NOW WE ARE SHOWING THE THIS PLAYER LIST FROM INVITATIONS API BUT WE NEED TO CHANGE THIS
        keyExtractor={(_, index) => index.toString()}
        style={styles.playerListStyle}
        ItemSeparatorComponent={itemSeparatorComponent}
        renderItem={({ item, index }) => {
          return (
            <GestureHandlerRootView>
              <View style={styles.playerCardMargin}>
                <ReanimatedSwipeable
                  enabled={false}
                  ref={ref => {
                    swipeableRef.current[index] = ref as Swipeable;
                  }}
                  friction={CountInt.count2}
                  enableTrackpadTwoFingerGesture
                  renderLeftActions={undefined}
                  renderRightActions={(_prog: any, drag: any) =>
                    RightAction(_prog, drag, item)
                  }>
                  <View style={styles.playerCardStyle}>
                    <View style={styles.playerCardImageWrapper}>
                      <Image
                        style={styles.playerCardImageStyle}
                        source={CHAT_USER_DEFAULT_PIC}
                      />
                      {item?.uuid === organizerInfo?.organizer_uuid && (
                        <View style={styles.iconWrapper}>
                          <CrownHostIcon
                            color={theme.colors.primary}
                            size={IconSize.large4}
                          />
                        </View>
                      )}
                    </View>
                    <View>
                      <Text
                        lineHeight={Spacing.large3}
                        fontFamily={Fonts.workSansMedium}
                        fontSize={FontSizes.fontMedium1}
                        content={item.first_name}
                      />
                      <Text
                        lineHeight={Spacing.large2}
                        fontFamily={Fonts.interRegular}
                        fontSize={FontSizes.fontSmall4}
                        content={'**** **** 4213'} // THIS IS STATIC AS OF NOW ONCE WE HAVE THE API WE SHOW THIS FROM API
                      />
                      <Text
                        lineHeight={Spacing.large2}
                        fontFamily={Fonts.interRegular}
                        fontSize={FontSizes.fontSmall4}
                        content={'Austin, TX, USA'} // THIS IS STATIC AS OF NOW ONCE WE HAVE THE API WE SHOW THIS FROM API
                      />
                      <Text
                        lineHeight={Spacing.large2}
                        fontFamily={Fonts.interRegular}
                        fontSize={FontSizes.fontSmall4}
                        content={'D: 4.324 S: 3.544 SS: 3.843'} // THIS IS STATIC AS OF NOW ONCE WE HAVE THE API WE SHOW THIS FROM API
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() => openRightSwipe(index)}
                      style={styles.threeDotsIconStyle}
                      activeOpacity={Opacity.opacity6}>
                      <VerticalDotsIcon pathFill={Color.lightGray} />
                    </TouchableOpacity>
                  </View>
                </ReanimatedSwipeable>
              </View>
            </GestureHandlerRootView>
          );
        }}
      />
    </View>
  );
};

export default GameDetailsScheduleInfo;
