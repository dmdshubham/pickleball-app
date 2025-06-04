import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import styles from './styles';
import { Labels } from '@constants/labels';
import { Game } from '@screens/MySchedule/Types';
import moment from 'moment';
import { GAME_DETAILS, RECORD_YOUR_GAMES, SCHEDULE } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { RootState } from '@redux/store';
import { isGuestUser } from '@utils/authRoles';
import { useSelector } from 'react-redux';
import PrivetGameIcon from '@assets/images/privetGameIcon';
import Text from '@components/Text';
import { CountInt, Spacing } from '@constants/common';
import { getGameIcon } from '@screens/HomeFeed/UpcomingGames/GameItem/GameItem';
import { getPickupGameFormat } from '@utils/commonUtils';

const ScheduleCard: React.FC<Game> = item => {
  const date = moment.utc(item?.start_time).format('D');
  const day = moment.utc(item?.start_time).format('ddd');
  const time = moment.utc(item?.start_time).format('h:mm A');
  const organizer = `${item?.organizer_first_name} ${item?.organizer_last_name}`;
  const isGuestLogin = isGuestUser();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const isUserOrganizer = (organizerUuid: string) => {
    return !isGuestLogin && userData?.uuid === organizerUuid;
  };
  const handleGoGameDetails = () => {
    if (item?.category_id === CountInt.count3) {
      navigate(RECORD_YOUR_GAMES, {
        routeFrom: SCHEDULE,
        recordGameId: item?.game_id,
        recordGameType:
          item?.format_id === CountInt.count1 ? 'Doubles' : 'Singles',
        isOrganizer: isUserOrganizer(item?.organizer_uuid),
      });
    } else {
      navigate(GAME_DETAILS, {
        gameId: item?.game_id,
        isOrganizer: isUserOrganizer(item?.organizer_uuid),
        gameDayId: item?.game_day_id,
        categoryId: item?.category_id,
      });
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleGoGameDetails}>
      <View style={styles.rowBetween}>
        <View style={styles.leftColumn}>
          <Text style={styles.day} content={day} />
          <Text style={styles.date} content={date} />
        </View>
        <View style={styles.middleColumn}>
          <Text content={item?.game_name} style={styles.gameName} />
          <Text content={item?.location} style={styles.location} />
        </View>
        <View style={styles.lockIconView}>
          {item?.is_private ? (
            <View style={styles.rightAuto}>
              <PrivetGameIcon />
            </View>
          ) : null}
          {getGameIcon(
            getPickupGameFormat(item?.game_format_id),
            Spacing.large3,
          )}
        </View>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.timeColumn}>
          <Text content={time} style={styles.time} />
        </View>
        <View style={styles.organizerColumn}>
          <Text content={organizer} style={styles.organizer} />
          <Text content={Labels.myAccount.organizer} style={styles.label} />
        </View>
        <Text content={item?.status} style={styles.status} />
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(ScheduleCard);
