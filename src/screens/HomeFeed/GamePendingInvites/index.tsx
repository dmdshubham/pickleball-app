import React, { useEffect } from 'react';
import { FlatList } from 'react-native';
import GamePendingInvitesCard from './components/GamePendingInvitesCard';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { CountInt, Length } from '@constants/common';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import NoGameComponent from '@components/NoGameComponent';
import { NoPendingGames } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import { BracketBuilderEnum } from '@enums/ENUM';
import * as screen from '@constants/screens';

const GamePendingInvites = () => {
  const { invitedList, fetchPickupInvitations } = usePickupInvites();

  const { theme } = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    fetchPickupInvitations(CountInt.count1, CountInt.count10);
  }, []);

  const onShowAllPress = () => {
    navigate(screen.MY_GAMES, { showTab: BracketBuilderEnum.INVITES });
  };

  const renderItem = ({ item }) => (
    <GamePendingInvitesCard
      uuid={item.uuid}
      name={item.name}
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
    <CommonSafeAreaView style={styles.safeAreaStyle}>
      <TitleWithShowAll
        title={'Labels.homeFeed.MyPendingInvites'}
        onShowAllPress={onShowAllPress}
        showButton={
          invitedList?.data && invitedList?.data?.length > Length.length0
        }
      />
      <FlatList
        data={invitedList?.data ?? []}
        horizontal={true}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        ListEmptyComponent={
          <NoGameComponent
            noDataText="Labels.homeFeed.NoPandingInvites"
            noDataIcon={<NoPendingGames />}
          />
        }
      />
    </CommonSafeAreaView>
  );
};

export default GamePendingInvites;
