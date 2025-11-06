import React, { useMemo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import { Game } from '@screens/MySchedule/Types';
import {
  BRACKET_PICKUP_PICKLEBALL,
  GAME_DETAILS,
  RECORD_YOUR_GAMES,
  SCHEDULE,
} from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { RootState } from '@redux/store';
import { isGuestUser } from '@utils/authRoles';
import { useSelector } from 'react-redux';
import PrivetGameIcon from '@assets/images/privetGameIcon';
import Text from '@components/Text';
import { CountInt, DateFormat } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { getTimeWithCurrentTimeZone } from '@utils/commonUtils';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import moment from 'moment';

const ScheduleCard: React.FC<Game & { onPress?: () => void }> = item => {
  const organizer = `${item?.organizer_first_name} ${item?.organizer_last_name}`;
  const isGuestLogin = isGuestUser();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { lookupTimezone } = useLookupTimezones();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const convertUTCtoTimezoneForDetails = (
    timezone: any,
    time: string,
    format: string = DateFormat.DDD_MMM_D,
    isShowAbbr: boolean = false,
  ) => {
    const localTime = moment.utc(time).tz(timezone.iana_tz_identifier);
    const formatted = isShowAbbr
      ? `${localTime.format(format)} ${localTime.zoneAbbr()}`
      : `${localTime.format(format)}`;
    return formatted;
  };
  const convertDateTimezone = (
    timezoneId: number,
    time: string,
    format: string = DateFormat.ddd_MM_D_h_mmA_z,
    isShowAbbr: boolean = false,
  ) => {
    if (timezoneId == CountInt.count0) {
      const formatTime = getTimeWithCurrentTimeZone(time, format);
      return formatTime;
    }
    const timezone = Array.isArray(lookupTimezone)
      ? lookupTimezone?.find(tz => tz.id == timezoneId)
      : null;

    if (!timezone) {
      const formatTime = getTimeWithCurrentTimeZone(time, format);
      return formatTime;
    }
    const formatedTime = convertUTCtoTimezoneForDetails(
      timezone,
      time,
      format,
      isShowAbbr,
    );

    return formatedTime;
  };
  const date = convertDateTimezone(
    item?.timezone_id ?? CountInt.count0,
    item?.start_time,
    DateFormat.D,
  );
  const day = convertDateTimezone(
    item?.timezone_id ?? CountInt.count0,
    item?.start_time,
    DateFormat.ddd,
  );
  const time = convertDateTimezone(
    item?.timezone_id ?? CountInt.count0,
    item?.start_time,
    DateFormat.H_MM_A,
  );
  const timeAbbr = convertDateTimezone(
    item?.timezone_id ?? CountInt.count0,
    item?.start_time,
    DateFormat.Z,
  );
  const isUserOrganizer = (organizerUuid: string) => {
    return !isGuestLogin && userData?.uuid === organizerUuid;
  };
  const handleGoGameDetails = () => {
    item?.onPress?.();
    if (item?.category_id === CountInt.count3) {
      navigate(RECORD_YOUR_GAMES, {
        routeFrom: SCHEDULE,
        recordGameId: item?.game_id,
        recordGameType:
          item?.format_id === CountInt.count1 ? 'Doubles' : 'Singles',
        isOrganizer: isUserOrganizer(item?.organizer_uuid),
      });
    } else {
      navigate(BRACKET_PICKUP_PICKLEBALL, {
        screen: GAME_DETAILS,
        params: {
          gameId: item?.game_id,
          isOrganizer: isUserOrganizer(item?.organizer_uuid),
          gameDayId: item?.game_day_id,
          categoryId: item?.category_id,
          routeFrom: SCHEDULE,
        },
      });
    }
  };

  const isTodayGame = useMemo(() => {
    if (!item?.start_time) {
      return false;
    }

    // find timezone if exists
    const timezone =
      Array.isArray(lookupTimezone) &&
      lookupTimezone.find(tz => tz.id === item?.timezone_id);

    // fallback to device timezone
    const tz = timezone?.iana_tz_identifier || moment.tz.guess();

    // convert both dates into same timezone
    const gameDate = convertDateTimezone(
      item?.timezone_id ?? CountInt.count0,
      item?.start_time,
      DateFormat.YYYY_MM_DD,
    );
    const todayDate = moment().tz(tz).format(DateFormat.YYYY_MM_DD);

    return gameDate === todayDate;
  }, [item?.start_time, item?.timezone_id, lookupTimezone]);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: isTodayGame
            ? theme.colors.shadowCard
            : theme.colors.safeAreaViewBackground,
        },
      ]}
      onPress={handleGoGameDetails}>
      <View style={styles.rowBetween}>
        <View style={styles.leftColumn}>
          <Text
            style={styles.day}
            content={day}
            numberOfLines={CountInt.count1}
          />
          <Text
            style={styles.date}
            content={date}
            numberOfLines={CountInt.count1}
          />
        </View>
        <View style={styles.middleColumn}>
          <Text
            content={item?.game_name}
            style={styles.gameName}
            numberOfLines={CountInt.count1}
          />
          <Text
            content={item?.location}
            style={styles.location}
            numberOfLines={CountInt.count1}
          />
        </View>
        <View style={styles.lockIconView}>
          {item?.is_private ? (
            <View style={styles.rightAuto}>
              <PrivetGameIcon />
            </View>
          ) : null}
          {/* remove the game icon for now because it's removed from my games list as well */}
          {/* {checkIcon(
            item?.game_format_id,
            item?.category_id,
            item?.format_id ?? CountInt.count0,
            theme.colors.primary,
          )} */}
        </View>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.leftColumn}>
          <Text
            style={styles.time}
            content={time}
            numberOfLines={CountInt.count1}
          />
          <Text
            style={styles.time}
            content={timeAbbr}
            numberOfLines={CountInt.count1}
          />
        </View>
        <View style={styles.middleColumn}>
          <Text
            content={organizer}
            style={styles.organizer}
            numberOfLines={CountInt.count1}
          />
          <Text
            content={Labels.myAccount.organizer}
            style={styles.label}
            numberOfLines={CountInt.count1}
          />
        </View>
        <Text
          content={item?.status}
          style={styles.status}
          numberOfLines={CountInt.count1}
        />
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(ScheduleCard);
