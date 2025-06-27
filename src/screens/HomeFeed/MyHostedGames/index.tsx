import React, { useEffect } from 'react';
import { FlatList, View } from 'react-native';
import MyHostedGamesCard from './components/MyHostedGamesCard';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import { CountInt } from '@constants/common';
import { styles } from './styles';
import { BracketBuilderEnum } from '@enums/ENUM';
import NoGameComponent from '@components/NoGameComponent';
import { NoHostedGmaes } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import * as screen from '@constants/screens';

const MyHostedGames = () => {
  const { myPickupGames, fetchMyGames, loading } = useGetMyPickupGames();

  useEffect(() => {
    fetchMyGames(CountInt.count1, BracketBuilderEnum.ACTIVE, true);
  }, []);

  const onShowAllPress = () => {
    navigate(screen.MY_GAMES);
  };

  const renderItem = ({ item }) => (
    <MyHostedGamesCard
      uuid={item.uuid}
      name={item.name}
      dateTimeStart={item.date_time_start}
      playingCount={0}
      notPlayingCount={0}
      waitlistCount={0}
      noReplyCount={0}
    />
  );

  return (
    <View style={styles.container}>
      <TitleWithShowAll
        title={'Labels.homeFeed.MyHostedGames'}
        onShowAllPress={onShowAllPress}
        showButton={
          myPickupGames?.data && myPickupGames?.data?.length > CountInt.count0
        }
      />
      <FlatList
        data={myPickupGames?.data ?? []}
        horizontal={true}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.contentContainer}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={
          loading ? null : (
            <NoGameComponent
              noDataText="Labels.homeFeed.NoHostedGames"
              noDataIcon={<NoHostedGmaes />}
            />
          )
        }
      />
    </View>
  );
};

export default MyHostedGames;
