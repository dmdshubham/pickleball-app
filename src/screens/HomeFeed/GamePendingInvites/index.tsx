import React, { useEffect } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import GamePendingInvitesCard from './components/GamePendingInvitesCard';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { CountInt } from '@constants/common';
import {styles} from './styles';

const GamePendingInvites = () => {
  const {
    invitedList,
    inviteLoading,
    loadMoreInvitedList,
    inviteLoadMore,
    inviteHasMoreData,
    fetchPickupInvitations,
  } = usePickupInvites();

  useEffect(() => {
    fetchPickupInvitations(CountInt.count1, CountInt.count10);
  }, []);

  const renderItem = ({ item }) => (
    <GamePendingInvitesCard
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
        data={invitedList?.data ?? []}
        horizontal={true}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default GamePendingInvites;
