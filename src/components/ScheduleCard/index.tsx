import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';
import { Labels } from '@constants/labels';
import ScheduleIcon from '@assets/images/ScheduleIcon';
import { Game } from '@screens/MySchedule/Types';
import moment from 'moment';
import { GAME_DETAILS } from '@constants/screens';
import { navigate } from '@utils/navUtils';

const ScheduleCard: React.FC<Game> = item => {
  const date = moment.utc(item?.start_time).format('D');
  const day = moment.utc(item?.start_time).format('ddd');
  const time = moment.utc(item?.start_time).format('h:mm A');
  const organizer = `${item?.organizer_first_name} ${item?.organizer_last_name}`;

  const handleGoGameDetails = () => {
    navigate(GAME_DETAILS, {
      gameId: item?.game_id,
      isOrganizer: false,
      gameDayId: item?.game_day_id,
      categoryId: item?.category_id,
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleGoGameDetails}>
      <View style={styles.rowBetween}>
        <View style={styles.leftColumn}>
          <Text style={styles.day}>{day}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <View style={styles.middleColumn}>
          <Text style={styles.gameName}>{item?.game_name}</Text>
          <Text style={styles.location}>{item?.location}</Text>
        </View>
        <ScheduleIcon />
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.timeColumn}>
          <Text style={styles.time}>{time}</Text>
        </View>
        <View style={styles.organizerColumn}>
          <Text style={styles.organizer}>{organizer}</Text>
          <Text style={styles.label}>{Labels.myAccount.organizer}</Text>
        </View>
        <Text style={styles.status}>{item?.status}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ScheduleCard;
