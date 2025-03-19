import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  Spacing,
  windowWidth,
} from '@constants/common';

import Header from '@components/Header';
import Text from '@components/Text';
import { ArrowRight, Location_marker } from '@assets/images';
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
import LeftArrow from '@assets/images/leftArrow';
import CalendarDateComponent from '@components/CalendarDate';
import {
  bracketBuilderStyles,
  gameCardStyles,
} from '@screens/BracketBuilder/styles';
import { rf } from '@utils/commonUtils';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';

const GameList = () => {
  const [count, setCount] = useState(0);
  const [date, setDate] = useState(moment().format(DateFormat.ddd_MMM_DD));

  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [isListView, setIsListView] = useState<boolean>(false);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();

  const { myPickupGames, loading, fetchMyGames } = useGetMyPickupGames();

  useFocusEffect(
    useCallback(() => {
      fetchMyGames(CountInt.count1);
    }, []),
  );
  useEffect(() => {
    setDate(moment().add(count, 'days').format(DateFormat.ddd_MMM_DD));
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
            <Location_marker
              color={Color.aquaMarine1}
              height={Spacing.large2}
              width={Spacing.large2}
            />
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
      <View style={[gameCardStyles.listEmptyContainer, styles.emptyView]}>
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
      <ActivityIndicatorComponent visible={loading} />
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={setIsVisibleGamesNear}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={setIsListView}
        isListOrMapView={isListView}
      />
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
        contentContainerStyle={[
          globalStyles.marginTop16,

          { width: windowWidth },
        ]}
        data={myPickupGames?.data ?? []}
        renderItem={({ item }) => renderGame(item)}
        keyExtractor={({ index }) => index + ''}
        ListEmptyComponent={!loading ? gameEmptyList() : null}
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
