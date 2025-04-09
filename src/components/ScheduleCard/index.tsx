import React from 'react';
import { View, Text } from 'react-native';
import { ScheduleItemProps } from '@screens/MySchedule/Types';
import styles from './styles';
import { Labels } from '@constants/labels';
import ScheduleIcon from '@assets/images/ScheduleIcon';

const ScheduleCard: React.FC<ScheduleItemProps> = ({
  date,
  day,
  gameName,
  location,
  time,
  organizer,
  status,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <View style={styles.leftColumn}>
          <Text style={styles.day}>{day}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <View style={styles.middleColumn}>
          <Text style={styles.gameName}>{gameName}</Text>
          <Text style={styles.location}>{location}</Text>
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
        <Text style={styles.status}>{status}</Text>
      </View>
    </View>
  );
};

export default ScheduleCard;
