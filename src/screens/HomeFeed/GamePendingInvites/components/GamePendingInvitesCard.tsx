import React from 'react';
import { View, Image } from 'react-native';
import { GamePendingInvitesCardProps } from './types';
import { createStyles } from './styles';
import { getTimeWithCurrentTimeZone } from '@utils/commonUtils';
import { CountInt, Spacing } from '@constants/common';
import { Location_marker } from '@assets/images';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import { BRACKET_PICKUP_PICKLEBALL, GAME_DETAILS } from '@constants/screens';
import TouchableOpacity from '@components/Touchable';
import { BracketBuilderEnum } from '@enums/ENUM';

const GamePendingInvitesCard: React.FC<GamePendingInvitesCardProps> = ({
  uuid,
  name,
  dateTimeStart,
  ratingRangeFrom = -1,
  ratingRangeTo = -1,
  organizerFirstName,
  organizerLastName,
  organizerProfileImage,
  locationDescription,
  gameDetails,
}) => {
  const { theme } = useTheme();

  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);

  const openGameDetails = () => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: GAME_DETAILS,
      params: {
        gameId: uuid,
        isOrganizer: false,
        gameDayId: gameDetails?.game_day_id || '',
        routeFrom: BracketBuilderEnum.InviteCard,
        isGameDayInvite: gameDetails?.is_game_day_invite,
      },
    });
  };
  return (
    <TouchableOpacity
      style={[globalStyles.cardBorder, globalStyles.cardStyle]}
      onPress={openGameDetails}>
      <Text style={styles.title} content={name} numberOfLines={1} />
      <Text
        style={styles.dateTime}
        content={getTimeWithCurrentTimeZone(dateTimeStart)}
      />
      <View style={globalStyles.divider} />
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
      {locationDescription ? (
        <>
          <View style={globalStyles.divider} />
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
        </>
      ) : null}
    </TouchableOpacity>
  );
};

export default GamePendingInvitesCard;
