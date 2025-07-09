import React from 'react';
import { FlatList, View } from 'react-native';
import MyHostedGamesCard from './components/MyHostedGamesCard';
import { CountInt } from '@constants/common';
import { styles } from './styles';
import NoGameComponent from '@components/NoGameComponent';
import { NoHostedGmaes } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import * as screen from '@constants/screens';
import { MyHostedGamesProps } from './types';

const MyHostedGames = ({ myPickupGames, loading }: MyHostedGamesProps) => {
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
