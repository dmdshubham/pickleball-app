import React from 'react';
import { FlatList, View } from 'react-native';
import GamePendingInvitesCard from './components/GamePendingInvitesCard';
import { Length } from '@constants/common';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { EMPTY_FOUR } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import { BracketBuilderEnum } from '@enums/ENUM';
import * as screen from '@constants/screens';
import { GamePendingInvitesProps } from './types';
import CreateNewGameView from '../UpcomingGames/CreateNewGameView';

const GamePendingInvites = ({ invitedList }: GamePendingInvitesProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const onShowAllPress = () => {
    navigate(screen.BRACKET_PICKUP_PICKLEBALL, {
      screen: screen.MY_GAMES,
      params: {
        showTab: BracketBuilderEnum.INVITES,
      },
    });
  };

  const renderItem = ({ item }) => (
    <GamePendingInvitesCard
      uuid={item.uuid}
      name={item.name}
      gameDetails={item}
      dateTimeStart={item.date_time_start}
      ratingRangeFrom={item.rating_range_from}
      ratingRangeTo={item.rating_range_to}
      organizerFirstName={item?.organizer?.organizer_first_name ?? ''}
      organizerLastName={item?.organizer?.organizer_last_name ?? ''}
      organizerProfileImage={item?.organizer?.organizer_profile_image ?? null}
      locationDescription={item.location_description}
    />
  );

  return (
    <View>
      <TitleWithShowAll
        title={'Labels.homeFeed.MyPendingInvites'}
        onShowAllPress={onShowAllPress}
        showButton={
          invitedList?.data && invitedList?.data?.length > Length.length0
        }
      />
      {invitedList?.data && invitedList?.data?.length > Length.length0 ? (
        <FlatList
          data={invitedList?.data.slice(0, 5) ?? []}
          horizontal={true}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
        />
      ) : (
        <CreateNewGameView 
          subtitle={'Labels.homeFeed.NoPandingInvites'} 
          backgroundImage={EMPTY_FOUR}
        />
      )}
    </View>
  );
};

export default GamePendingInvites;
