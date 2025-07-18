import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useIsFocused } from '@react-navigation/native';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyListComponent from '../components/EmptyComponent';
import GroupList from '../components/Groups';
import { InviteProps } from '../types';
import { createStyles } from './style';
import { getGetInvitedList } from '../ManageInvites/hooks/getGetInvitedList';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PickleballUser from '../components/PickleballUser';

const InviteSelected: React.FC<InviteProps> = ({ gameId, gameDayId }) => {
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const {
    invitedList,
    page,
    onEndReached,
    loading,
    loadInvited,
    clearInvitedData,
  } = getGetInvitedList();
  const renderGroups = ({ item }: { item: GroupProps; index: number }) => {
    const isChecked = selectedGroups.includes(item.id);
    return (
      <GroupList
        groupImage={item.group_image}
        groupName={item.group_name}
        playerCount={item?.member_images?.length || 0}
        checked={isChecked}
        disabled={!!item?.is_invited}
        onToggle={() => handleCheckBoxToggle(item.id)}
      />
    );
  };

  const renderInviteItem = ({ item }: { item: InvitedListItemProps }) => {
    let content = null;
    // if (item.type === MANAGE_INVITES_TABS.PICKLEBALL) {
    const profileUrl = item?.profile_picture_url
      ? {
          uri: item?.profile_picture_url,
        }
      : CHAT_USER_DEFAULT_PIC;
    content = (
      <View style={styles.userContainer}>
        <PickleballUser
          profileUrl={profileUrl}
          name={`${item.first_name} ${item.last_name}`}
          phone={item.phone}
          city={item.city}
          ratingDoubles={item.doubles_rating?.toString()}
          ratingSingles={item.singles_rating?.toString()}
          ratingSkinnySingles={item.skinny_singles_rating?.toString()}
          checked={false}
          onToggle={() => {}}
          isManageInvites={true}
          isShowCheck={false}
          // handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
          {...item}
        />
      </View>
    );
  };
  return (
    <View style={styles.friendsContainer}>
      {loading && isFocused ? (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      ) : null}
      <FlatList
        data={invitedList}
        extraData={rerenderFlag}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={renderInviteItem}
        contentContainerStyle={styles.playerList}
        ListEmptyComponent={
          !loading && (
            <EmptyListComponent text={'Labels.brackets.noSelectedToShowYet'} />
          )
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

export default InviteSelected;
