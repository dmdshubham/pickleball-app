import React from 'react';
import { FlatList, View } from 'react-native';
import MyHostedGamesCard from './components/MyHostedGamesCard';
import { CountInt } from '@constants/common';
import { styles } from './styles';
import NoGameComponent from '@components/NoGameComponent';
import { EMPTY_ONE, EMPTY_THREE, EMPTY_TWO, NoHostedGmaes } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import * as screen from '@constants/screens';
import { itemProps, MyHostedGamesProps } from './types';
import CreateNewGameView from '../UpcomingGames/CreateNewGameView';

const MyHostedGames = ({ hostedGamesData, loading }: MyHostedGamesProps) => {
  const onShowAllPress = () => {
    navigate(screen.BRACKET_PICKUP_PICKLEBALL, {
      screen: screen.MY_GAMES,
      params: { showHostedGames: true },
    });
  };

  const renderItem = ({ item }: { item: itemProps }) => (
    <MyHostedGamesCard
      uuid={item?.game_id}
      name={item?.game_name}
      dateTimeStart={item?.start_time}
      playingCount={item?.playing}
      notPlayingCount={item?.not_playing}
      waitlistCount={item?.waitlisted}
      noReplyCount={item?.pending_invites}
      gameDayId={item?.game_day_id}
      isPrivate={item?.is_private}
      format_id={item?.format_id ?? CountInt.count0}
      category_id={item?.category_id ?? CountInt.count0}
      timezone_id={item?.timezone_id}
    />
  );

  return (
    <View style={styles.container}>
      <TitleWithShowAll
        title={'Labels.homeFeed.MyHostedGames'}
        onShowAllPress={onShowAllPress}
        showButton={
          hostedGamesData?.data &&
          hostedGamesData?.data?.length > CountInt.count0
        }
      />
      {hostedGamesData && hostedGamesData?.data ? (
        <FlatList
          data={
            hostedGamesData && hostedGamesData?.data
              ? hostedGamesData?.data?.slice(0, 5)
              : []
          }
          horizontal={true}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.contentContainer}
          showsHorizontalScrollIndicator={false}
        />
      ) : (
        <CreateNewGameView 
          subtitle={'Labels.homeFeed.NoHostedGames'}
          backgroundImage={EMPTY_THREE}  
        />
      )}
    </View>
  );
};

export default MyHostedGames;
