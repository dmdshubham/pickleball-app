import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Card from '@components/Card';
import Text from '../../../components/Text';
import { Color, CountInt, Fonts, Length, Spacing } from '@constants/common';
import WhiteHeart from '@assets/images/whiteHeart';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';
import ClubIcon from '@assets/images/clubIcon';
import { CalendarWithClock, Location_marker } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import { GAME_DETAILS } from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';
import { getTimeWithCurrentTimeZone } from '@utils/commonUtils';
import { EllipsizeMode } from '@enums/ENUM';

const PublicGameCard = ({ item }) => {
  const { t } = useTranslation();
  const onPressGameCard = (
    gameId: string,
    isOrganizer: boolean,
    gameDayId: string,
  ) => {
    navigate(GAME_DETAILS, {
      gameId: gameId,
      isOrganizer: isOrganizer,
      gameDayId: gameDayId,
      routeFrom: Labels.exploreScreen.nearByGames,
    });
  };

  return (
    <TouchableOpacity
      onPress={() =>
        onPressGameCard(
          item?.uuid,
          item?.is_organizer,
          item?.upcoming_game_days?.[0]?.uuid
            ? item?.upcoming_game_days?.[0]?.uuid
            : item?.past_game_days?.[0]?.uuid,
        )
      }>
      <Card cardStyle={styles.cardContainer}>
        <View style={styles.titleContainer}>
          <Text
            content={item?.name}
            style={styles.subHeadingText}
            numberOfLines={Length.length1}
            ellipsizeMode={EllipsizeMode.TAIL}
          />
          <View style={styles.favView}>
            <WhiteHeart />
          </View>
        </View>

        <View style={styles.dateTimeContainer}>
          <CalendarWithClock />
          <Text
            content={getTimeWithCurrentTimeZone(item?.next_game_day)}
            numberOfLines={Spacing.small1}
            color={Color.white}
          />
        </View>
        <View style={styles.textView}>
          <RatingRange />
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
        <View
          style={styles.thirdRow}>
          <View style={styles.textView}>
            <AgeRate />
            <Text
              content={
                item?.age_range_from === CountInt.countMinus1
                  ? 'Labels.setStatus.any'
                  : item?.age_range_from + ' - ' + item?.age_range_to
              }
              style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
            />
          </View>
          <View style={styles.clubIcon}>
            <ClubIcon />
          </View>
        </View>
        <View style={styles.lastRow}>
          <View style={styles.textView}>
            <Players />
            <Text
              content={`${item?.players_count} ${t('Labels.brackets.players')}`}
              style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
            />
          </View>
          {/** TODO: this is organiser name and not getting from the API */}
          {/* <Text
            content={`${item?.name}`}
            style={[
              styles.organiserName,
              styles.organiserMore
            ]}
            numberOfLines={Length.length1}
            ellipsizeMode={EllipsizeMode.TAIL}
          /> */}
        </View>

        {item.location_description ? (
          <View style={styles.cardBottom}>
            <View style={styles.footerView}>
              <Location_marker
                color={Color.textLight}
                height={Spacing.large2}
                width={Spacing.large2}
              />
              <Text
                content={item.location_description}
                style={[styles.text, { color: Color.white }]}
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
