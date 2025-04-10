import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Card from '@components/Card';
import Text from '../../../components/Text';
import moment from 'moment-timezone';
import { Color, CountInt, DateFormat, Fonts, Spacing } from '@constants/common';
import WhiteHeart from '@assets/images/whiteHeart';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';
import ClubIcon from '@assets/images/clubIcon';
import { Location_marker } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import { GAME_DETAILS } from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';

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
        <View style={styles.viewContainer}>
          <Text
            content={moment(item?.next_game_day)
              .tz(moment.tz.guess())
              .format(DateFormat.ddd_MM_D_h_mmA_z)}
            numberOfLines={Spacing.small1}
            style={styles.subHeadingText}
          />
          <View style={styles.favView}>
            <WhiteHeart />
          </View>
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
        <View style={styles.lastRow}>
          <View style={styles.textView}>
            <Players />
            <Text
              content={`${item?.players_count} ${t('Labels.brackets.players')}`}
              style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
            />
          </View>
          <ClubIcon />
        </View>

        {item.location_description ? (
          <View style={styles.cardBottom}>
            <View style={styles.footerView}>
              <Location_marker
                color={Color.aquaMarine1}
                height={Spacing.large2}
                width={Spacing.large2}
              />
              <Text content={item.location_description} style={styles.text} />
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
