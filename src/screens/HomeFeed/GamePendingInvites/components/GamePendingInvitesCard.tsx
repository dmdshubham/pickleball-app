import React from 'react';
import { View, Image } from 'react-native';
import { format } from 'date-fns';
import { GamePendingInvitesCardProps } from './types';
import { createStyles } from './styles';
import { formatDate, getDayFromDate } from '@utils/commonUtils';
import { Color, DateFormat, Spacing } from '@constants/common';
import { Location_marker } from '@assets/images';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import globalStyles from '@styles/globalStyles';

const GamePendingInvitesCard: React.FC<GamePendingInvitesCardProps> = ({
  name,
  dateTimeStart,
  ratingRangeFrom = -1,
  ratingRangeTo = -1,
  organizerFirstName,
  organizerLastName,
  organizerProfileImage,
  locationDescription,
}) => {
  const { themeMode, setThemeMode, theme } = useTheme();

  const styles = createStyles(theme);
  const formattedDay = getDayFromDate(dateTimeStart);
  const formattedDate = formatDate(dateTimeStart, DateFormat.MMM_D);
  const formattedTime = formatDate(dateTimeStart, DateFormat.hh_mm_A);

  return (
    <View style={[globalStyles.cardBorder, styles.card]}>
      <Text style={styles.title} content={name} numberOfLines={1} />
      <View style={styles.divider} />
      <Text
        style={styles.dateTime}
        content={`${formattedDay} ${formattedDate} | ${formattedTime} EST`}
      />
      {(ratingRangeFrom > -1 || ratingRangeTo > -1) && (
        <Text
          style={styles.rating}
          content={`${ratingRangeFrom > -1 ? ratingRangeFrom.toFixed(3) : '—'} - ${ratingRangeTo > -1 ? ratingRangeTo.toFixed(3) : '—'}`}
        />
      )}
      {(organizerFirstName || organizerLastName) && (
        <View style={styles.organizerRow}>
          {organizerProfileImage ? (
            <Image
              source={{ uri: organizerProfileImage }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.avatarPlaceholder} />
          )}
          <Text
            style={styles.organizerName}
            content={`${organizerFirstName} ${organizerLastName}`}
          />
        </View>
      )}
      <View style={styles.divider} />
      {locationDescription ? (
        <View style={styles.locationRow}>
          <Location_marker
            color={theme.colors.text}
            height={Spacing.large3}
            width={Spacing.large3}
          />
          <Text
            style={styles.location}
            content={locationDescription}
            numberOfLines={1}
          />
        </View>
      ) : null}
    </View>
  );
};

export default GamePendingInvitesCard;
