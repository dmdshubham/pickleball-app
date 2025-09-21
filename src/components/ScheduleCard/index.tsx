import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import { Game } from '@screens/MySchedule/Types';
import moment from 'moment';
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
import { CountInt } from '@constants/common';
import { checkIcon } from '@screens/BracketBuilder/MyGames/common';
import { useTheme } from '@styles/theme/ThemeProvider';

const ScheduleCard: React.FC<Game & { onPress: () => void }> = item => {
  const date = moment.utc(item?.start_time).format('D');
  const day = moment.utc(item?.start_time).format('ddd');
  const time = moment.utc(item?.start_time).format('h:mm A');
  const organizer = `${item?.organizer_first_name} ${item?.organizer_last_name}`;
  const isGuestLogin = isGuestUser();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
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

  return (
    <TouchableOpacity style={styles.card} onPress={handleGoGameDetails}>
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
        <View style={styles.timeColumn}>
          <Text
            content={time}
            style={styles.time}
            numberOfLines={CountInt.count2}
          />
        </View>
        <View style={styles.organizerColumn}>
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
