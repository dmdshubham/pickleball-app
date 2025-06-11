import { ReactNode, useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, TextProps } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { startCase } from 'lodash';
import moment from 'moment-timezone';

import Text from '@components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  BracketBuilderEnum,
  GameDetailsTabsEnum,
  PickupGameStatusType,
  Status,
} from '@enums/ENUM';
import {
  CalendarImg,
  CopyIcon,
  DuprRatingIcon,
  KingOfCourtIcon,
  Location_marker,
  RoundRobinIcon,
  ScrambleIcon,
  UsersIcon,
} from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { GameDayTypeProps } from '@screens/BracketBuilder/types';
import { getPickupGameFormat } from '@utils/commonUtils';
import { pickupGameInvitations } from '@redux/reducers/gameRequestSlice';
import { AppDispatch } from '@redux/store';
import { navigate } from '@utils/navUtils';
import * as screen from '@constants/screens';
import RightChevron from '@assets/images/rightChevron';
import { ShowGlobalToast } from '@utils/toastProvider';
import {
  GameInvitationsTypeProps,
  GetPickupGameTypes,
  GroupLocation,
} from '../../../../types/common';
import { styles } from './styles';
import { ScheduleGameDayPicker } from './ScheduleGameComponent';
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
}
interface IconWithTextContentProps {
  content: string;
  leftIconComponent: ReactNode;
  numberOfLines?: number;
  rightIconComponent?: ReactNode;
  onPressRightIcon?: () => void;
  additionalText?: string;
  rowTextStyle?: TextProps['style'];
}
interface PlayerStatusRowProps {
  title: string;
  playerCount: string;
  onPressInfoPlayerStatus: () => void;
  disabled: boolean;
}
const IconWithTextContent = ({
  content,
  leftIconComponent,
  numberOfLines,
  rightIconComponent,
  onPressRightIcon,
  additionalText,
  rowTextStyle,
}: IconWithTextContentProps) => {
  return (
    <View style={styles.iconTextContainer}>
      <View style={styles.iconWrapperStyle}>{leftIconComponent}</View>
      <View style={globalStyles.flex1}>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.interRegular}
          content={content}
          color={Color.white}
          numberOfLines={numberOfLines}
          additionalText={additionalText}
          style={rowTextStyle}
        />
      </View>
      {rightIconComponent && (
        <TouchableOpacity
          onPress={onPressRightIcon}
          style={styles.rightIconWrapperStyle}>
          {rightIconComponent}
        </TouchableOpacity>
      )}
    </View>
  );
};
const PlayerStatusRow = ({
  title,
  playerCount,
  onPressInfoPlayerStatus,
  disabled,
}: PlayerStatusRowProps) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPressInfoPlayerStatus}
      activeOpacity={Opacity.opacity9}
      style={styles.playerRowContainer}>
      <View style={globalStyles.flex1}>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.workSansMedium}
          content={startCase(title)}
          style={styles.statusTextStyle}
        />
      </View>
      <Text
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        content={playerCount}
        style={styles.countTextStyle}
      />
      <RightChevron size={IconSize.medium3} color={Color.white} />
    </TouchableOpacity>
  );
};

const separatorLine = () => <View style={styles.separatorLine} />;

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
}: GameDetailsScheduleInfoProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedTab, setSelectedTab] = useState<string>(
    GameDetailsTabsEnum.Info,
  );
  const [gameInvitationsInfo, setGameInvitationsInfo] =
    useState<GameInvitationsTypeProps>();
  const { t } = useTranslation();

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

  const gameRatings =
    gameDetails?.rating_range_from === -CountInt.count1 ||
    gameDetails?.rating_range_to === -CountInt.count1
      ? t('Labels.setStatus.any')
      : `${String(gameDetails?.rating_range_from)} - ${String(gameDetails?.rating_range_to)}`;
  const gameAgeRange =
    gameDetails?.age_range_from === -CountInt.count1 ||
    gameDetails?.age_range_to === -CountInt.count1
      ? t('Labels.setStatus.any')
      : `${String(gameDetails?.age_range_from)} - ${String(gameDetails?.age_range_to)}`;

  const playerStatusArray = gameInvitationsInfo
    ? Object.entries(gameInvitationsInfo?.response?.player_status).map(
        ([status, data]) => ({
          status,
          list: data.list || [],
          count: data.count || CountInt.count0,
        }),
      )
    : [];

  const hideStatusButton =
    currentGameDayInfo?.Status === PickupGameStatusType.GameComplete ||
    currentGameDayInfo?.Status === PickupGameStatusType.MatchStarted ||
    currentGameDayInfo?.Status === PickupGameStatusType.OptIn ||
    currentGameDayInfo?.Status === PickupGameStatusType.PoolsCreated;

  const copyToClipboard = () => {
    if (gameDetails?.location_description) {
      Clipboard.setString(gameDetails?.location_description);
      ShowGlobalToast(
        'Alert.copiedToClipboard',
        ToastEnumType.success,
        Timeout.timeout0,
        ToastEnumType.modal,
      );
    }
  };
  const deviceTimezone = moment.tz.guess();

  const gameDayText =
    gameDetails?.repeated === BracketBuilderEnum.REPEAT_NEVER
      ? 'Labels.brackets.singleGameDay'
      : 'Labels.brackets.nextGameDay';

  const gameTypeIcon = (formatId?: number) => {
    switch (formatId) {
      case CountInt.count1:
        return (
          <ScrambleIcon
            style={styles.locationIconStyle}
            height={IconSize.large4}
            width={IconSize.large4}
          />
        );
      case CountInt.count2:
        return (
          <RoundRobinIcon
            style={styles.locationIconStyle}
            height={IconSize.large4}
            width={IconSize.large4}
          />
        );
      case CountInt.count3:
        return (
          <KingOfCourtIcon
            style={styles.locationIconStyle}
            height={IconSize.large4}
            width={IconSize.large4}
          />
        );
      case CountInt.count4:
        return (
          <DuprRatingIcon
            style={styles.locationIconStyle}
            height={IconSize.large4}
            width={IconSize.large4}
          />
        );
      default:
        return (
          <ScrambleIcon
            style={styles.locationIconStyle}
            height={IconSize.large4}
            width={IconSize.large4}
          />
        );
    }
  };

  const getBracketType = () => {
    switch (gameDetails?.format_id) {
      case CountInt.count2:
        return t('Labels.ratings.Singles');
      case CountInt.count6:
        return t('Labels.ratings.Skinny_Singles');
      case CountInt.count7:
        return t('Labels.ratings.Doubles');
      default:
        return t('Labels.ratings.Doubles');
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.headerTabsContainer,
          hideScheduleTab && styles.justifyContent,
        ]}>
        <TouchableOpacity
          onPress={() => setSelectedTab(GameDetailsTabsEnum.Info)}
          style={styles.titleButtonStyle}>
          <Text
            color={
              selectedTab === GameDetailsTabsEnum.Info || hideScheduleTab
                ? Color.white
                : Color.aquaMarine1
            }
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            content={'Labels.brackets.info'}
          />
        </TouchableOpacity>
        {!hideScheduleTab && (
          <TouchableOpacity
            onPress={() => setSelectedTab(GameDetailsTabsEnum.Schedule)}
            style={styles.titleButtonStyle}>
            <Text
              color={
                selectedTab === GameDetailsTabsEnum.Schedule
                  ? Color.white
                  : Color.aquaMarine1
              }
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.brackets.schedule'}
            />
          </TouchableOpacity>
        )}
        <View
          style={[
            styles.selectedBorder,
            selectedTab === GameDetailsTabsEnum.Schedule &&
              styles.scheduleTabSelectedStyle,
            hideScheduleTab && styles.fullBorderStyle,
          ]}
        />
      </View>
      {selectedTab === GameDetailsTabsEnum.Info && (
        <>
          <View style={styles.infoTabContainer}>
            <IconWithTextContent
              leftIconComponent={gameTypeIcon(gameDetails?.game_format_id)}
              content={getPickupGameFormat(gameDetails?.game_format_id)}
            />
            <IconWithTextContent
              leftIconComponent={
                <CalendarImg
                  height={IconSize.large2}
                  width={IconSize.large2}
                  color={Color.arcticLime}
                />
              }
              content={t(gameDayText, {
                date: moment(currentGameDayInfo?.StartTime)
                  .tz(deviceTimezone)
                  .format(DateFormat.dddd),
              })}
              rowTextStyle={styles.gameDayTextStyle}
              additionalText={`\n${moment(currentGameDayInfo?.StartTime)
                .tz(deviceTimezone)
                .format(DateFormat.MMM_DD_h_mm_A_z)}`}
            />
            {locationDescription?.court_name && (
              <IconWithTextContent
                leftIconComponent={
                  <Location_marker
                    height={IconSize.large4}
                    width={IconSize.large4}
                    style={styles.locationIconStyle}
                  />
                }
                content={`${locationDescription?.court_name}\n${locationDescription.full_address}`}
                rightIconComponent={<CopyIcon />}
                onPressRightIcon={copyToClipboard}
                numberOfLines={CountInt.count2}
                rowTextStyle={styles.locationTextStyle}
              />
            )}
            <IconWithTextContent
              leftIconComponent={<UsersIcon />}
              content={
                gameDetails?.max_players === -CountInt.count1
                  ? 'Labels.scramble.unlimited'
                  : t('Labels.scramble.maxOf') +
                    ' ' +
                    String(gameDetails?.max_players)
              }
              additionalText={
                gameDetails?.max_players === -CountInt.count1
                  ? ''
                  : t('Labels.brackets.players')
              }
            />
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large3}
              content="Bracket type:"
              additionalText={getBracketType()}
            />
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large3}
              content="Labels.myAccount.gender"
              additionalText={`: ${gameDetails?.gender}`}
            />
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large3}
              content="Labels.brackets.age"
              additionalText={gameAgeRange}
            />
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large3}
              content={t('Labels.brackets.ratings', {
                ratings: gameRatings,
              })}
            />
            {separatorLine()}
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large3}
              content={moment(currentGameDayInfo?.StartTime).format(
                DateFormat.dddd_MMM_DD,
              )}
              style={styles.userStatusRowContainerStyle}
            />
            {playerStatusArray?.map((val, idx) => (
              <PlayerStatusRow
                disabled={disabled}
                onPressInfoPlayerStatus={() => {
                  navigate(screen.PLAYER_LIST, {
                    statusInfo: val,
                    gameDayDate: currentGameDayInfo?.StartTime,
                    gameId: gameDetails?.uuid,
                    gameDayId: currentGameDayInfo?.UUID,
                    isOrganizer: isOrganizer,
                    hideStatusButton: hideStatusButton || isPastGameDay,
                  });
                }}
                key={idx}
                playerCount={String(val?.count)}
                title={val?.status}
              />
            ))}
          </View>
        </>
      )}
      {selectedTab === GameDetailsTabsEnum.Schedule && (
        <>
          <View>
            <ScheduleGameDayPicker
              disabled={disabled}
              gameId={gameDetails?.uuid}
              upcomingDaysData={scheduleGameDays}
              onPressUpdate={onPressUpdate}
              isOrganizer={isOrganizer}
              scrollViewRef={scrollViewRef}
              isPrivateGame={gameDetails?.set_private}
            />
          </View>
        </>
      )}
    </View>
  );
};

export default GameDetailsScheduleInfo;
