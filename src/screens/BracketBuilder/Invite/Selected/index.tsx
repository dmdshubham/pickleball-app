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
import { InvitedListItemProps } from '../ManageInvites/Types';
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

  const renderInviteItem = ({ item }: { item: InvitedListItemProps }) => {
    let content = null;
    // if (item.type === MANAGE_INVITES_TABS.PICKLEBALL) {
    const profileUrl = item?.profile_picture_url
      ? {
          uri: item?.profile_picture_url,
        }
      : CHAT_USER_DEFAULT_PIC;
    const isChecked = selectedItems.includes(item?.uuid);

    content = (
      <View style={styles.userContainer}>
        <PickleballUser
          profileUrl={profileUrl}
          name={item?.group_name ?? `${item.first_name} ${item.last_name}`}
          phone={item.phone}
          city={item.city}
          ratingDoubles={item.doubles_rating?.toString()}
          ratingSingles={item.singles_rating?.toString()}
          ratingSkinnySingles={item.skinny_singles_rating?.toString()}
          checked={true}
          onToggle={() => {}}
          isManageInvites={false}
          onToggle={() => handleCheckBoxToggle(item)}
          isShowCheck={true}
          isSelectedTab={item?.id}
          playerCount={item?.member_images?.length || 0}
          // handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
          {...item}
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
