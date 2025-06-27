import React, { useEffect } from 'react';
import { FlatList, View } from 'react-native';
import MyHostedGamesCard from './components/MyHostedGamesCard';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import { CountInt } from '@constants/common';
import {styles} from './styles';
import { BracketBuilderEnum } from '@enums/ENUM';
import NoGameComponent from '@components/NoGameComponent';
import { NoHostedGmaes } from '@assets/images';

const MyHostedGames = () => {
  const {  myPickupGames, fetchMyGames } = useGetMyPickupGames();

  useEffect(() => {
    fetchMyGames(CountInt.count1, BracketBuilderEnum.ACTIVE);
  }, []);

  const renderItem = ({ item }) => (
    <MyHostedGamesCard
      uuid={item.uuid}
      name={item.name}
      dateTimeStart={item.date_time_start}
      ratingRangeFrom={item.rating_range_from}
      ratingRangeTo={item.rating_range_to}
      organizerFirstName={item?.organizer?.organizer_first_name ?? ""}
      organizerLastName={item?.organizer?.organizer_last_name?? ""}
      organizerProfileImage={item?.organizer?.organizer_profile_image?? null}
      locationDescription={item.location_description}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={myPickupGames?.data ?? []}
        horizontal={true}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.contentContainer}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={
          <NoGameComponent
            noDataText="Labels.homeFeed.NoHostedGames"
            noDataIcon={<NoHostedGmaes />}
          />
        }
      />
    </View>
  );
};

export default MyHostedGames;
