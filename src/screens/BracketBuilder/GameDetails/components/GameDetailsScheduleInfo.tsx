import { useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Image,
} from 'react-native';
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
  ChatEnum,
  Color,
  CountInt,
  Durations,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  PAYWALL_OFFERINGS,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import {
  BracketBuilderEnum,
  PickupGameStatusType,
  updateStatusApiEnum,
} from '@enums/ENUM';
import { GameDayTypeProps } from '@screens/BracketBuilder/types';
import {
  GetPickupGameTypes,
  PickupGamePlayerCountProps,
  PickupGamePlayerListProps,
  PlayerListPropsTypes,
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
import {
  EXIST_PLAYER_EDIT,
  GAME_DETAILS,
  GROUP_CHANNEL,
  USER_PROFILE,
  USER_PROFILE_NAVIGATOR,
} from '@constants/screens';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { SendbirdGroupChannelCreateParams } from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import EmptyListComponent from '@screens/BracketBuilder/Invite/components/EmptyComponent';
import { t } from 'i18next';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { ShowGlobalToast } from '@utils/toastProvider';
import { usePaywall } from '@hooks/usePaywall';

interface GameDetailsScheduleInfoProps {
  gameDetails: GetPickupGameTypes | null;
  currentGameDayInfo?: GameDayTypeProps;
  disabled: boolean;
  isFocused?: boolean;
  organizerInfo?: {
    organizer_uuid: string;
    organizer_game_id: string;
    organizer_email: string;
    organizer_first_name: string;
    organizer_last_name: string;
    organizer_handle: null | string;
    organizer_profile_image: string;
  };
  playerCountInfo: PickupGamePlayerCountProps;
  currentTabSelected?: (val: string) => void;
  playerListInfo?: PickupGamePlayerListProps;
  playerListLoading?: boolean;
  isAdminOrganizer?: boolean;
  isWaiting?: boolean;
  isAllowUpdateOption?: boolean;
  isGuestLogin?: boolean;
}
interface PlayerStatusRowProps {
  title: string;
  playerCount: string;
  onPressInfoPlayerStatus: () => void;
  disabled: boolean;
  selected?: boolean;
  maxPlayers?: number;
  isWaiting?: boolean;
}

interface PlayerListItemProps {
  dupr_id: string;
  email: string;
  first_name: string;
  last_name: string;
  name_suffix: string;
  profile_image: string;
  rating_doubles: number;
  rating_singles: number;
  rating_skinny_singles: number;
  status: string;
  uuid: string;
  viewable: boolean;
  city: string;
  state_abbreviation: string;
  country_abbreviation: string;
  phone: string;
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
  gameDetails,
  disabled,
  organizerInfo,
  playerCountInfo,
  currentTabSelected,
  playerListInfo,
  playerListLoading,
  isAdminOrganizer,
  isWaiting,
  currentGameDayInfo,
  isAllowUpdateOption,
  isGuestLogin = false,
}: GameDetailsScheduleInfoProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { sdk, currentUser } = useSendbirdChat();
  const { triggerPaywall, isSubscribed } = usePaywall();
  const userProps = useUserTrackingProps();
  const [selectedTab, setSelectedTab] = useState<string>(
    updateStatusApiEnum.playing,
  );
  const [openIndex, setOpenIndex] = useState<number | null>();

  const swipeableRef = useRef<Array<Swipeable | null>>([]);
  const openedRow = useRef<number | null>(null);

  const renderTabTitle = (status: string) => {
    switch (status) {
      case updateStatusApiEnum.playing:
        return 'Buttons.YES';
      case updateStatusApiEnum.notPlaying:
        return 'Buttons.NO';
      case updateStatusApiEnum.waitlisted:
        return 'Buttons.WAIT';
      case updateStatusApiEnum.pending_invites:
        return 'Buttons.NO_REPLAY';
      default:
        return '';
    }
  };

  const renderTabStatus = (status: string) => {
    switch (status) {
      case updateStatusApiEnum.playing:
        return BracketBuilderEnum.PLAYING;
      case updateStatusApiEnum.notPlaying:
        return BracketBuilderEnum.NOT_PLAYING;
      case updateStatusApiEnum.waitlisted:
        return BracketBuilderEnum.WAITING;
      case updateStatusApiEnum.pending_invites:
        return BracketBuilderEnum.PENDING;
      default:
        return BracketBuilderEnum.PLAYING;
    }
  };

  const statusArray = playerCountInfo
    ? Object.entries(playerCountInfo).map(([key, value]) => ({
        status: key,
        count: value,
      }))
    : [];

  const handleEditTier = (item: any) => {
    swipeableRef.current[openedRow.current]?.close();
    navigate(EXIST_PLAYER_EDIT, {
      item: item,
      isWaiting: isWaiting,
      isAdminOrganizer: isAdminOrganizer,
      gameDayId: currentGameDayInfo?.UUID,
      gameId: currentGameDayInfo?.PickupGameUUID,
      isAllowUpdateOption: isAllowUpdateOption,
      isGameComplete:
        currentGameDayInfo?.Status === PickupGameStatusType.GameComplete
          ? true
          : false,
      disableUpdateStatus:
        currentGameDayInfo?.Status === PickupGameStatusType.GameComplete ||
        currentGameDayInfo?.Status === PickupGameStatusType.MatchStarted ||
        currentGameDayInfo?.Status === PickupGameStatusType.OptIn ||
        currentGameDayInfo?.Status === PickupGameStatusType.PoolsCreated,
      currentGameDayInfo: currentGameDayInfo,
      eventName: gameDetails?.name,
    });
  };

  const replaceToGroupChannelScreen = (channel: SendbirdGroupChannel) => {
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };
  const createChatRoom = async (otherUserId: string) => {
    const params: SendbirdGroupChannelCreateParams = {
      invitedUserIds: [currentUser?.userId, otherUserId],
      name: ChatEnum.PrivateChat,
      isDistinct: true,
      isDiscoverable: false,
      isPublic: false,
      isStrict: true,
      operatorUserIds: [otherUserId],
      customType: ChatEnum.PrivateChat,
    };
    swipeableRef.current[openedRow.current]?.close();
    const channel = await sdk.groupChannel.createChannel(params);
    replaceToGroupChannelScreen(channel);
    amplitudeTrackEvent(amplitudeEvents.PRIVATE_GROUP, userProps, {
      screenName: GAME_DETAILS,
      channel: channel,
    });
  };

  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>,
    item: PlayerListPropsTypes,
  ) => {
    const showEditIcon =
      item?.source || currentUser?.userId === item.uuid || isAdminOrganizer;
    const showChatIcon = !(item?.source || currentUser?.userId === item.uuid);
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateX:
              drag.value +
              Width.width87 *
                (showChatIcon && showEditIcon
                  ? CountInt.count2
                  : showChatIcon || showEditIcon
                    ? CountInt.count1
                    : CountInt.count1),
          },
        ],
      };
    });

    return (
      <Reanimated.View style={[styles.swipeRowWrapper, styleAnimation]}>
        {showChatIcon && (
          <TouchableOpacity
            onPress={async () => {
              if (isGuestLogin) {
                ShowGlobalSignUpModal();
                return;
              }
              if (item.is_blocker) {
                ShowGlobalToast(
                  'Labels.toast.canNotChat',
                  ToastEnumType.error,
                  Durations.High,
                  ToastEnumType.modal,
                );
              } else if (item.is_friend) {
                await createChatRoom(item.uuid);
              } else {
                const didSubscribe = await triggerPaywall({
                  offeringKey: PAYWALL_OFFERINGS.CHAT,
                  onAlreadySubscribed: () => {
                    // already has a subscription.
                    createChatRoom(item.uuid);
                  },
                });
                if (didSubscribe) {
                  // a new subscription was purchased, create the chat room.
                  await createChatRoom(item.uuid);
                }
              }
            }}
            activeOpacity={Opacity.opacity7}
            style={[
              styles.swipeRightButton,
              !showEditIcon && styles.swipeRightButtonStyle,
            ]}>
            <MessageIcon
              color={Color.transparent}
              strokeWidth={BorderWidth.extraSmall2}
              stroke={Color.green}
            />
          </TouchableOpacity>
        )}
        {showEditIcon && (
          <TouchableOpacity
            onPress={() => handleEditTier(item)}
            activeOpacity={Opacity.opacity7}
            style={styles.swipeRightEditButton}>
            <PencilIcon />
          </TouchableOpacity>
        )}
      </Reanimated.View>
    );
  };

  const itemSeparatorComponent = () => <View style={styles.itemSeparator} />;

  const openRightSwipe = (index: number) => {
    // close previous row if it exists and is not the same
    if (openedRow.current !== null && openedRow.current !== index) {
      swipeableRef.current[openedRow.current]?.close();
      setOpenIndex(null);
    }

    const ref = swipeableRef.current[index];
    if (ref) {
      ref.openRight();
      setTimeout(() => {
        ref.openRight();
        setOpenIndex(index);
      }, Timeout.timeout100);
      openedRow.current = index; // track the currently opened row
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
          {statusArray?.map((val, idx) => (
            <PlayerStatusRow
              disabled={disabled}
              onPressInfoPlayerStatus={() => {
                setSelectedTab(val.status);
                currentTabSelected &&
                  currentTabSelected(renderTabStatus(val.status));
              }}
              key={idx}
              playerCount={String(val?.count)}
              title={renderTabTitle(val?.status)}
              selected={selectedTab === val?.status}
              maxPlayers={gameDetails?.max_players ?? CountInt.count0}
            />
          ))}
        </View>
      </ScrollView>
      {playerListLoading ? (
        <View style={styles.indicatorWrapper}>
          <ActivityIndicatorComponent
            style={styles.transparentBackground}
            visible={playerListLoading}
            withModal={false}
          />
        </View>
      ) : (
        <FlatList
          data={playerListInfo?.list}
          keyExtractor={(_, index) => index.toString()}
          style={styles.playerListStyle}
          ItemSeparatorComponent={itemSeparatorComponent}
          ListEmptyComponent={() => {
            return (
              <EmptyListComponent
                text={`${t('Labels.brackets.noPlayersThisList')}`}
              />
            );
          }}
          renderItem={({ item, index }) => {
            return (
              <GestureHandlerRootView>
                <View
                  style={[
                    styles.playerCardMargin,
                    openIndex === index && styles.activePlayerCardMargin,
                  ]}>
                  <ReanimatedSwipeable
                    ref={ref => {
                      swipeableRef.current[index] = ref as Swipeable;
                    }}
                    enabled={
                      !currentGameDayInfo?.user_status ||
                      currentGameDayInfo?.user_status ===
                        BracketBuilderEnum.PENDING
                        ? false
                        : true
                    }
                    friction={CountInt.count2}
                    enableTrackpadTwoFingerGesture
                    renderLeftActions={undefined}
                    renderRightActions={(_prog: any, drag: any) =>
                      RightAction(_prog, drag, item)
                    }
                    onSwipeableWillClose={() => setOpenIndex(null)}
                    onSwipeableWillOpen={() => setOpenIndex(index)}
                    onSwipeableOpenStartDrag={() => {
                      setOpenIndex(index);
                      if (
                        openedRow.current !== null &&
                        openedRow.current !== index
                      ) {
                        swipeableRef.current[openedRow.current]?.close();
                      }
                      openedRow.current = index;
                    }}
                    onSwipeableCloseStartDrag={() => {
                      if (openedRow.current === index) {
                        openedRow.current = null;
                      }
                    }}>
                    <View
                      style={[
                        styles.playerCardStyle,
                        openIndex === index && styles.openRowCardStyle,
                      ]}>
                      <TouchableOpacity
                        onPress={() => {
                          if (item?.viewable) {
                            navigate(USER_PROFILE_NAVIGATOR, {
                              screen: USER_PROFILE,
                              params: {
                                userId: item.uuid,
                              },
                            });
                          } else {
                            ShowGlobalToast(
                              'Alert.profileAccessDenied',
                              ToastEnumType.info,
                              Timeout.timeout0,
                              ToastEnumType.modal,
                            );
                          }
                        }}
                        activeOpacity={Opacity.opacity8}
                        style={styles.playerCardImageWrapper}>
                        <Image
                          style={styles.playerCardImageStyle}
                          source={
                            item.profile_image
                              ? { uri: item?.profile_image }
                              : CHAT_USER_DEFAULT_PIC
                          }
                        />
                        {item?.uuid === organizerInfo?.organizer_uuid && (
                          <View style={styles.iconWrapper}>
                            <CrownHostIcon
                              color={theme.colors.primary}
                              size={IconSize.large4}
                            />
                          </View>
                        )}
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          if (item?.viewable) {
                            navigate(USER_PROFILE_NAVIGATOR, {
                              screen: USER_PROFILE,
                              params: {
                                userId: item.uuid,
                              },
                            });
                          } else {
                            ShowGlobalToast(
                              'Alert.profileAccessDenied',
                              ToastEnumType.info,
                              Timeout.timeout0,
                              ToastEnumType.modal,
                            );
                          }
                        }}
                        activeOpacity={Opacity.opacity8}
                        style={styles.playerTextWrapper}>
                        <Text
                          lineHeight={Spacing.large3}
                          fontFamily={Fonts.workSansMedium}
                          fontSize={FontSizes.fontMedium1}
                          content={[
                            item.first_name,
                            item.last_name,
                            item.name_suffix,
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          style={styles.playerCardNameTextStyles}
                        />
                        {item.phone ? (
                          <Text
                            lineHeight={Spacing.large2}
                            fontFamily={Fonts.workSansRegular}
                            fontSize={FontSizes.fontSmall4}
                            content={item.phone}
                          />
                        ) : null}
                        <Text
                          lineHeight={Spacing.large2}
                          fontFamily={Fonts.workSansRegular}
                          fontSize={FontSizes.fontSmall4}
                          content={`${item.city ? item.city + ', ' : ''}${[item.state_abbreviation, item.country_abbreviation].filter(Boolean).join(' ')}`}
                        />
                        <Text
                          lineHeight={Spacing.large2}
                          fontFamily={Fonts.workSansRegular}
                          fontSize={FontSizes.fontSmall4}
                          content={`D: ${!item?.rating_doubles ? 'NR' : item?.rating_doubles} S: ${!item?.rating_singles ? 'NR' : item?.rating_singles} SS: ${!item?.rating_skinny_singles ? 'NR' : item?.rating_skinny_singles}`}
                        />
                        {item?.source && isAdminOrganizer && (
                          <Text
                            content={
                              item?.source === 'phone'
                                ? 'Labels.brackets.PhoneContact'
                                : 'Labels.brackets.ManualInvite'
                            }
                            fontFamily={Fonts.interRegular}
                            fontSize={FontSizes.fontSize10}
                          />
                        )}
                      </TouchableOpacity>
                      <TouchableOpacity
                        disabled={
                          !currentGameDayInfo?.user_status ||
                          currentGameDayInfo?.user_status ===
                            BracketBuilderEnum.PENDING
                            ? true
                            : false
                        }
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
      )}
    </View>
  );
};

export default GameDetailsScheduleInfo;
