import React from 'react';
import { View, Image } from 'react-native';
import { MyHostedGamesCardProps } from './types';
import { createStyles } from './styles';
import { getTimeWithCurrentTimeZone } from '@utils/commonUtils';
import { CountInt, Spacing } from '@constants/common';
import { Location_marker } from '@assets/images';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';

const MyHostedGamesCard: React.FC<MyHostedGamesCardProps> = ({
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
  const globalStyles = commonStyles(theme);

  const playerCountView = (playerCount: any, playingStatus: string) => {
    return (
      <View style={styles.playerCountContainer}>
        <Text content={playerCount} style={styles.playerCount} />
        <Text content={playingStatus} style={styles.playingStatus} />
      </View>
    );
  };
  return (
    <View style={[globalStyles.cardBorder, globalStyles.cardStyle]}>
      <Text style={styles.title} content={name} numberOfLines={1} />
      <Text
        style={styles.dateTime}
        content={getTimeWithCurrentTimeZone(dateTimeStart)}
      />
      <View style={globalStyles.divider} />
      <View style={styles.rowContainer}>
        {/* Using dummy value for now */}
        {playerCountView(2, 'Labels.setStatus.playing')}
        {playerCountView(4, 'Labels.setStatus.Not_Playing')}
      </View>
      <View style={[styles.rowContainer, styles.smallMarginTop]}>
        {playerCountView(6, 'Labels.setStatus.waitList')}
        {playerCountView(8, 'Labels.setStatus.noReply')}
      </View>
      <View style={globalStyles.divider} />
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
            numberOfLines={CountInt.count1}
          />
        </View>
      ) : null}
    </View>
  );
};

export default MyHostedGamesCard;
