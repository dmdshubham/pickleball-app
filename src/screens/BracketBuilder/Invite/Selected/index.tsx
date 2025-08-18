import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useIsFocused } from '@react-navigation/native';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyListComponent from '../components/EmptyComponent';
import { InviteProps } from '../types';
import { createStyles } from './style';
import { getGetInvitedList } from '../ManageInvites/hooks/getGetInvitedList';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PickleballUser from '../components/PickleballUser';
import {
  ButtonRole,
  CountInt,
  Percentages,
  TimeInSeconds,
  ToastEnumType,
} from '@constants/common';
import { InvitedListUserProps } from '../ManageInvites/Types';
import { friendListStyles } from '@screens/Chats/FriendList/styles';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { useDispatch } from 'react-redux';
import { inviteMembers } from '../reducers/inviteMembersSlice';
import { getGetGroupsList } from '../ManageInvites/hooks/getGetGroupsList';
import { ShowGlobalToast } from '@utils/toastProvider';
const PAGE_LIMIT = CountInt.count10;

const InviteSelected: React.FC<InviteProps> = ({
  tierId,
  data,
  isChanged,
  setIsChanged,
  gameId,
}) => {
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectedList, setSelectedList] = useState<string[]>([]);

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { groupList, loadGroups, clearGroupsData } = getGetGroupsList();
  const {
    invitedList,
    page,
    onEndReached,
    loading,
    loadInvited,
    clearInvitedData,
  } = getGetInvitedList();
  useEffect(() => {
    const params = {
      page: CountInt.count1,
      limit: PAGE_LIMIT,
      id: tierId,
      gameId: gameId,
    };
    loadInvited(params);
    loadGroups(params);
    return () => {
      clearInvitedData();
      clearGroupsData();
    };
  }, [isFocused]);

  const dispatch = useDispatch();
  const handleCheckBoxToggle = (item: { id?: string; uuid?: string }) => {
    setIsChanged(true);
    const itemId = item?.uuid || item?.id;

    setSelectedItems(prevSelectedItems => {
      if (prevSelectedItems.includes(itemId)) {
        return prevSelectedItems.filter(id => id !== itemId);
      } else {
        return [...prevSelectedItems, itemId];
      }
    });
  };

  const saveInviteItems = () => {
    if (isChanged) {
      const member_ids = selectedItems.filter(id => typeof id === 'string');
      const group_ids = selectedItems.filter(id => typeof id !== 'string');

      const params = {
        tierId: tierId,
        group_ids: group_ids,
        member_ids: member_ids,
        gameId: gameId,
      };
      dispatch(inviteMembers(params));
    } else {
      ShowGlobalToast(
        'Labels.brackets.selectPlayer',
        ToastEnumType.info,
        TimeInSeconds.TIME_1000,
        ToastEnumType.modal,
      );
    }
  };
  useEffect(() => {
    const ids = invitedList?.map(item => item?.uuid).filter(Boolean) || [];
    const gIds = groupList?.map(item => item?.id).filter(Boolean) || [];
    setSelectedItems([...ids, ...gIds]);
  }, [invitedList, groupList]);
  useEffect(() => {
    setSelectedList([...invitedList, ...groupList]);
  }, [invitedList]);

  const renderInviteItem = ({
    item: { user },
  }: {
    item: InvitedListUserProps;
  }) => {
    let content = null;
    // if (item.type === MANAGE_INVITES_TABS.PICKLEBALL) {
    const profileUrl = user?.profile_picture_url
      ? {
          uri: user?.profile_picture_url,
        }
      : CHAT_USER_DEFAULT_PIC;
    const isChecked = selectedItems.includes(`${user?.uuid}`);

    content = (
      <View style={styles.userContainer}>
        <PickleballUser
          profileUrl={profileUrl}
          name={user?.group_name ?? `${user?.first_name} ${user?.last_name}`}
          phone={user?.phone}
          city={user?.city}
          ratingDoubles={user?.doubles_rating?.toString()}
          ratingSingles={user?.singles_rating?.toString()}
          ratingSkinnySingles={user?.skinny_singles_rating?.toString()}
          checked={true}
          onToggle={() => {}}
          isManageInvites={false}
          onToggle={() => handleCheckBoxToggle(user)}
          isShowCheck={true}
          isSelectedTab={`${user?.id}`}
          playerCount={user?.member_images?.length || 0}
          // handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
          {...user}
        />
      </View>
    );
    return content;
  };

  return (
    <View style={styles.friendsContainer}>
      {loading && isFocused ? (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      ) : null}
      <FlatList
        data={selectedList}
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
      <View style={friendListStyles.continueButtonWrapper}>
        <Button
          width={Percentages.hundred}
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          style={friendListStyles.continueButton}
          onPress={() => saveInviteItems()}
          titleStyle={friendListStyles.textColor}
        />
      </View>
    </View>
  );
};

export default InviteSelected;
