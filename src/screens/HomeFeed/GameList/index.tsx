import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
// import { FriendsListPopupProps } from './types';
import { goBack } from '@utils/navUtils';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import PaginationFooter from '@components/PaginationFooter';

import Header from '@components/Header';
import Text from '@components/Text';
import {
  ArrowLeft,
  ArrowRight,
  Location_marker,
  Pink_heart,
  RightAngleIcon,
  RightArrow,
} from '@assets/images';
import { styles } from './styles';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import { useFocusEffect } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Card from '@components/Card';
import Players from '@assets/images/players';
import ClubIcon from '@assets/images/clubIcon';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import moment from 'moment';
import WhiteHeart from '@assets/images/whiteHeart';
import CircleBackButton from '@components/CircleBackButton';
import RightChevron from '@assets/images/rightChevron';
import LeftArrow from '@assets/images/leftArrow';
import NewCalendar from '@assets/images/newCalendar';
import CalendarDateComponent from '@components/CalendarDate';
import {
  bracketBuilderStyles,
  gameCardStyles,
} from '@screens/BracketBuilder/styles';
import { rf } from '@utils/commonUtils';

const GameList = () => {
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const [count, setCount] = useState(0);
  const [date, setDate] = useState(moment().format('ddd MMM DD'));

  const { myPickupGames, loading, fetchMyGames, loadMoreUser } =
    useGetMyPickupGames();

  useFocusEffect(
    useCallback(() => {
      fetchMyGames(CountInt.count1);
    }, []),
  );
  useEffect(() => {
    setDate(moment().add(count, 'days').format('ddd MMM DD'));
  }, [count]);
  const changeDate = days => {
    setCount(days);
  };

  const renderGame = item => {
    return (
      <Card cardStyle={styles.cardContainer}>
        <View style={styles.viewContainer}>
          <Text
            content={moment(
              item?.upcoming_game_days?.[0]?.start_time
                ? item?.upcoming_game_days?.[0]?.start_time
                : item?.past_game_days?.[0]?.start_time,
            ).format(DateFormat.ddd_MMM_DD_h_MM_A)} //this text will replace with actuall data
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
                ? 'Labels.brackets.any'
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
                ? 'Labels.brackets.any'
                : item?.age_range_from + ' - ' + item?.age_range_to
            }
            style={styles.text}
          />
        </View>
        <View style={styles.textView}>
          <Players />
          <Text content={item?.players_count} style={styles.text} />
        </View>
        <View style={styles.cardBottom}>
          <View style={styles.footerView}>
            <Location_marker color={Color.aquaMarine1} />
            <Text content={item.location_description} style={styles.text} />
          </View>
          <View>
            <ClubIcon />
          </View>
        </View>
      </Card>
    );
  };
  const gameEmptyList = () => {
    return (
      <View style={gameCardStyles.listEmptyContainer}>
        <Text
          style={bracketBuilderStyles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesToShowYet"
        />
      </View>
    );
  };

  return (
    <View style={[globalStyles.centeredView, styles.container]}>
      {/* // GameList text will be removed once other header PR will be merged */}
      <Header title="GameList" goBack={goBack} />
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.header}>
        <View style={styles.headerView}>
          <Text
            content="Labels.homeFeed.MySchedule"
            style={styles.headingText}
          />
          <ArrowRight />
        </View>
        <Text
          content={'Labels.homeFeed.AddGame'}
          style={[styles.headingText, { color: Color.arcticLime }]}
        />
      </View>
      <FlatList
        style={globalStyles.marginTop16}
        data={myPickupGames?.data ?? []}
        ListFooterComponent={() => (isLoadMore ? <PaginationFooter /> : null)}
        renderItem={({ item }) => renderGame(item)}
        keyExtractor={({ index }) => index + ''}
        ListEmptyComponent={gameEmptyList}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footerContainer}>
        <TouchableOpacity onPress={() => changeDate(count - 1)}>
          <CircleBackButton icon={<LeftArrow />} />
        </TouchableOpacity>
        <CalendarDateComponent date={date} />
        <TouchableOpacity onPress={() => changeDate(count + 1)}>
          <CircleBackButton icon={<ArrowRight />} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default GameList;
