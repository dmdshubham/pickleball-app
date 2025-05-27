import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';
import { Labels } from '@constants/labels';
import ScheduleIcon from '@assets/images/ScheduleIcon';
import { Game } from '@screens/MySchedule/Types';
import moment from 'moment';
import { GAME_DETAILS } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { RootState } from '@redux/store';
import { isGuestUser } from '@utils/authRoles';
import { useSelector } from 'react-redux';
import PrivetGameIcon from '@assets/images/privetGameIcon';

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
    navigate(GAME_DETAILS, {
      gameId: item?.game_id,
      isOrganizer: isUserOrganizer(item?.organizer_uuid),
      gameDayId: item?.game_day_id,
      categoryId: item?.category_id,
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleGoGameDetails}>
      <View style={styles.rowBetween}>
        <View style={styles.leftColumn}>
          <Text style={styles.day} allowFontScaling={false}>
            {day}
          </Text>
          <Text style={styles.date} allowFontScaling={false}>
            {date}
          </Text>
        </View>
        <View style={styles.middleColumn}>
          <Text style={styles.gameName} allowFontScaling={false}>
            {item?.game_name}
          </Text>
          <Text style={styles.location} allowFontScaling={false}>
            {item?.location}
          </Text>
        </View>
        <View style={styles.lockIconView}>
          {item?.is_private ? (
            <View style={styles.rightAuto}>
              <PrivetGameIcon />
            </View>
          ) : null}
          <ScheduleIcon />
        </View>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.timeColumn}>
          <Text style={styles.time} allowFontScaling={false}>
            {time}
          </Text>
        </View>
        <View style={styles.organizerColumn}>
          <Text style={styles.organizer} allowFontScaling={false}>
            {organizer}
          </Text>
          <Text style={styles.label} allowFontScaling={false}>
            {Labels.myAccount.organizer}
          </Text>
        </View>
        <Text style={styles.status} allowFontScaling={false}>
          {item?.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(ScheduleCard);
