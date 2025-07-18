import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useIsFocused } from '@react-navigation/native';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyListComponent from '../components/EmptyComponent';
import GroupList from '../components/Groups';
import { InviteProps } from '../types';
import { createStyles } from './style';
import { getGetInvitedList } from '../ManageInvites/hooks/getGetInvitedList';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PickleballUser from '../components/PickleballUser';
import { ButtonRole, CountInt, Percentages } from '@constants/common';
import { InvitedListItemProps } from '../ManageInvites/Types';
import { friendListStyles } from '@screens/Chats/FriendList/styles';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { useDispatch } from 'react-redux';
import { inviteMembers } from '../reducers/inviteMembersSlice';
const PAGE_LIMIT = CountInt.count10;

const InviteSelected: React.FC<InviteProps> = ({
  gameId,
  gameDayId,
  tierId,
  data,
}) => {
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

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
  useEffect(() => {
    const params = { page: page, limit: PAGE_LIMIT, id: tierId };
    loadInvited(params);
  }, []);

  const dispatch = useDispatch();
  const handleCheckBoxToggle = (item: string) => {
    const itemId = item?.uuid || item?.id;
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId],
    );
  };

  const saveInviteItems = () => {
    const params = {
      tierId: tierId,
      group_ids: data?.group_ids ? [...data?.group_ids] : [],
      member_ids: [...new Set([...selectedItems, ...data?.member_ids])],
    };
    dispatch(inviteMembers(params));
  };

  useEffect(() => {
    const ids = invitedList?.map(item => item?.uuid).filter(Boolean) || [];
    setSelectedItems(ids);
  }, [data]);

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
          name={`${item.first_name} ${item.last_name}`}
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
      <View style={friendListStyles.enableBtnContainer}>
        <Button
          width={Percentages.hundred}
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          onPress={() => saveInviteItems()}
          titleStyle={friendListStyles.textColor}
        />
      </View>
    </View>
  );
};

export default InviteSelected;
