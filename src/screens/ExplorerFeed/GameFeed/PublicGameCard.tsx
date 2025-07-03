import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import Card from '@components/Card';
import Text from '../../../components/Text';
import { CountInt, Fonts, Length, Spacing } from '@constants/common';
import WhiteHeart from '@assets/images/whiteHeart';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';
import { CalendarWithClock, Location_marker } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';
import {
  getPickupGameFormat,
  getTimeWithCurrentTimeZone,
} from '@utils/commonUtils';
import { EllipsizeMode } from '@enums/ENUM';
import { getGameIcon } from '@screens/HomeFeed/UpcomingGames/GameItem/GameItem';
import { useTheme } from '@styles/theme/ThemeProvider';

const PublicGameCard = ({ item, onPressGameCard, isGameOnMap = false }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity onPress={onPressGameCard}>
      <Card cardStyle={styles.cardContainer}>
        <View style={styles.titleContainer}>
          <Text
            content={item?.name}
            style={styles.subHeadingText}
            numberOfLines={Length.length1}
            ellipsizeMode={EllipsizeMode.TAIL}
          />
          {item?.is_organizer || item?.is_favorite ? (
            <View style={styles.favView}>
              <WhiteHeart />
            </View>
          ) : null}
        </View>

        <View style={styles.dateTimeContainer}>
          <CalendarWithClock pathFill={theme.colors.text} />
          <Text
            content={getTimeWithCurrentTimeZone(item?.next_game_day)}
            numberOfLines={Spacing.small1}
            color={theme.colors.text}
          />
        </View>
        <View style={[styles.textView, { marginTop: Spacing.xxSmall }]}>
          <RatingRange color={theme.colors.text} />
          <Text
            content={
              item?.rating_range_from === CountInt.countMinus1 ||
              item?.rating_range_to === CountInt.countMinus1
                ? 'Labels.setStatus.any'
                : item?.rating_range_from + ' - ' + item?.rating_range_to
            }
            style={styles.text}
          />
        </View>
        <View style={styles.thirdRow}>
          <View style={styles.textView}>
            <AgeRate color={theme.colors.text} />
            <Text
              content={
                item?.age_range_from === CountInt.countMinus1
                  ? 'Labels.setStatus.any'
                  : item?.age_range_from + ' - ' + item?.age_range_to
              }
              style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
            />
          </View>
        </View>
        <View style={styles.lastRow}>
          <View style={styles.textView}>
            <Players color={theme.colors.text} />
            <Text
              content={`${item?.players_count} ${t('Labels.brackets.players')}`}
              style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
            />
          </View>
        </View>

        <View style={[styles.dateTimeContainer, styles.lastRowName]}>
          {getGameIcon(
            getPickupGameFormat(item?.format_id),
            Spacing.large3,
            theme.colors.primary,
          )}
          <Text
            content={`${item?.organizer_first_name} ${item?.organizer_last_name}`}
            style={[
              styles.organiserName,
              styles.organiserMore,
              { marginTop: Spacing.xxSmall },
            ]}
            numberOfLines={Length.length1}
            ellipsizeMode={EllipsizeMode.TAIL}
          />
        </View>

        {!isGameOnMap && item?.location_details?.court_name ? (
          <View style={styles.cardBottom}>
            <View style={styles.footerView}>
              <Location_marker
                color={theme.colors.locationIconColor}
                height={Spacing.large2}
                width={Spacing.large2}
              />
              <Text
                content={item?.location_details?.court_name}
                style={[styles.text, { color: theme.colors.text }]}
              />
            </View>
          </View>
        ) : (
          <View style={globalStyles.marginBottom11} />
        )}
      </Card>
    </TouchableOpacity>
  );
};

export default PublicGameCard;
