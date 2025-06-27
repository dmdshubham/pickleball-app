import React, { useEffect } from 'react';
import { FlatList, View } from 'react-native';
import MyHostedGamesCard from './components/MyHostedGamesCard';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import { CountInt } from '@constants/common';
import { styles } from './styles';
import { BracketBuilderEnum } from '@enums/ENUM';
import NoGameComponent from '@components/NoGameComponent';
import { NoHostedGmaes } from '@assets/images';

const MyHostedGames = () => {
  const { myPickupGames, fetchMyGames } = useGetMyPickupGames();

  useEffect(() => {
    fetchMyGames(CountInt.count1, BracketBuilderEnum.ACTIVE);
  }, []);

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
