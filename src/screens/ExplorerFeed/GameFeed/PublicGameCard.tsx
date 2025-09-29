import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import Card from '@components/Card';
import Text from '../../../components/Text';
import { CountInt, Fonts, Length, Spacing } from '@constants/common';
import WhiteHeart from '@assets/images/whiteHeart';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';
import {
  CalendarWithClock,
  CrownHostIcon,
  Location_marker,
} from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';
import {
  convertUTCtoTimezone,
  getTimeWithCurrentTimeZone,
} from '@utils/commonUtils';
import { EllipsizeMode } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';

const PublicGameCard = ({ item, onPressGameCard, isGameOnMap = false }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { lookupTimezone } = useLookupTimezones();

  const convertTimezone = (timezoneId, time) => {
    //TODO: this may need to uncomment after Json review

    // if (timezoneId == CountInt.count0) {
    const formatTime = getTimeWithCurrentTimeZone(time);
    return formatTime;
    // }
    // const timezone = lookupTimezone?.find(tz => tz.id == timezoneId);
    // if (!timezone) {
    //   const formatTime = getTimeWithCurrentTimeZone(time);
    //   return formatTime;
    // }
    // const formatedTime = convertUTCtoTimezone(timezone, time);
    // return formatedTime;
  };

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
            content={convertTimezone(item?.timezone_id, item?.next_game_day)}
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
          <CrownHostIcon style={styles.hostIcon} />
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

        {(!isGameOnMap && item?.location_details?.court_name) ||
        item?.custom_address ? (
          <View style={styles.cardBottom}>
            <View style={styles.footerView}>
              <Location_marker
                color={theme.colors.locationIconColor}
                height={Spacing.large2}
                width={Spacing.large2}
              />
              <Text
                content={
                  item?.location_details?.court_name || item?.custom_address
                }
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
