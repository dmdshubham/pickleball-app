import React, { useEffect } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import GamePendingInvitesCard from './components/GamePendingInvitesCard';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { CountInt } from '@constants/common';
import { createStyles } from './styles';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '@styles/theme/ThemeProvider';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import Text from '@components/Text';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const GamePendingInvites = () => {
  const {
    invitedList,
    inviteLoading,
    loadMoreInvitedList,
    inviteLoadMore,
    inviteHasMoreData,
    fetchPickupInvitations,
  } = usePickupInvites();

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const route = useRoute();
  const { isFullScreen = false } = route?.params ?? {};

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
      organizerFirstName={item?.organizer?.organizer_first_name ?? ''}
      organizerLastName={item?.organizer?.organizer_last_name ?? ''}
      organizerProfileImage={item?.organizer?.organizer_profile_image ?? null}
      locationDescription={item.location_description}
      isFullScreenCard={isFullScreen}
    />
  );

  return (
    <CommonSafeAreaView style={styles.safeAreaStyle}>
      {isFullScreen ? <Header goBack={goBack} title="Buttons.BACK" /> : null}
      {/* <View style={styles.container}>  // Will uncomment if needed for full screen
        {isFullScreen ? (
          <Text
            content="Labels.homeFeed.MyPendingInvites"
            style={styles.headerStyle}
          />
        ) : null} */}
        <FlatList
          data={invitedList?.data ?? []}
          horizontal={isFullScreen ? false : true}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
        />
      {/* </View> */}
    </CommonSafeAreaView>
  );
};

export default GamePendingInvites;
