import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useIsFocused } from '@react-navigation/native';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { FlatList, Keyboard, View } from 'react-native';
import EmptyListComponent from '../components/EmptyComponent';
import { InviteProps } from '../types';
import { createStyles } from './style';
import { getGetInvitedList } from '../ManageInvites/hooks/getGetInvitedList';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PickleballUser from '../components/PickleballUser';
import {
  ButtonRole,
  CountInt,
  Opacity,
  Percentages,
  Spacing,
  TimeInSeconds,
  ToastEnumType,
} from '@constants/common';
import { InvitedListUserProps } from '../ManageInvites/Types';
import { friendListStyles } from '@screens/Chats/FriendList/styles';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { useDispatch, useSelector } from 'react-redux';
import { inviteMembers } from '../reducers/inviteMembersSlice';
import { getGetGroupsList } from '../ManageInvites/hooks/getGetGroupsList';
import { ShowGlobalToast } from '@utils/toastProvider';
import {
  areArraysEqual,
  fixUserDuprRating,
  getUserAddress,
  rh,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import GroupList from '../components/Groups';
import { RootState } from '@redux/store';
import CommonSafeAreaView from '@components/CommonSafeareaView';
const PAGE_LIMIT = CountInt.count60;

const InviteSelected: React.FC<InviteProps> = ({
  tierId,
  data,
  isChanged,
  setIsChanged,
  gameId,
  playerIdLoading,
}) => {
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [invitedIds, setInvitedIds] = useState<string[]>([]);
  const [selectedList, setSelectedList] = useState<string[]>([]);
  const [isDisabled, setIsDisabled] = useState(true);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { groupList, loadGroups, clearGroupsData } = getGetGroupsList();
  const { data: inviteListUpdatedData } = useSelector(
    (state: RootState) => state?.reducer?.inviteMembersSlice,
  );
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
    //TODO: Uncomment this when we have a way to clear the data
    // return () => {
    //   clearInvitedData();
    //   clearGroupsData();
    // };
  }, [isFocused, inviteListUpdatedData]);

  const dispatch = useDispatch();
  const handleCheckBoxToggle = (item: { id?: string; uuid?: string }) => {
    setIsChanged(true);
    const itemId = item?.uuid || item?.id || item;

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
    const gIds = groupList?.map(item => item?.id).filter(Boolean) || [];
    const ids =
      invitedList?.map(item => item?.user?.uuid).filter(Boolean) || [];
    setInvitedIds([...gIds, ...ids]);
    setSelectedItems([...gIds, ...ids]);
  }, [invitedList, groupList]);

  useEffect(() => {
    setSelectedList([...invitedList, ...groupList]);
  }, [invitedList]);

  useEffect(() => {
    if (areArraysEqual(invitedIds, selectedItems)) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [invitedIds, selectedItems]);

  const renderInviteItem = ({
    item: {
      user,
      group_name = null,
      group_image = '',
      id,
      total_members = 0,
      source,
    },
  }: {
    item: InvitedListUserProps;
  }) => {
    let content = null;
    const profileUrl = user?.profile_picture_url
      ? {
          uri: user?.profile_picture_url,
        }
      : CHAT_USER_DEFAULT_PIC;
    const isChecked = selectedItems.includes(user?.uuid ? `${user?.uuid}` : id);

    content = (
      <View style={styles.userContainer}>
        {group_name ? (
          <PickleballUser
            profileUrl={
              group_image ? { uri: group_image } : CHAT_USER_DEFAULT_PIC
            }
            name={group_name}
            checked={isChecked}
            onToggle={() => {}}
            isManageInvites={false}
            source={source}
            onToggle={() => handleCheckBoxToggle(id)}
            isShowCheck={true}
            isSelectedTab={id}
            playerCount={total_members || 0}
            // handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
            {...user}
          />
        ) : (
          <PickleballUser
            profileUrl={profileUrl}
            name={user?.first_name + ' ' + user?.last_name}
            phone={user?.phone}
            source={source}
            city={getUserAddress(user)}
            ratingDoubles={fixUserDuprRating(user?.rating_doubles)}
            ratingSingles={fixUserDuprRating(user?.rating_singles)}
            ratingSkinnySingles={fixUserDuprRating(user?.rating_skinny_singles)}
            checked={isChecked}
            disabled={!!user?.is_invited}
            onToggle={() => handleCheckBoxToggle(user?.uuid)}
            onPress={() => {
              Keyboard.dismiss();
              navigate(USER_PROFILE, { userId: user?.uuid });
            }}
          />
        )}
      </View>
    );
    return content;
  };

  return (
    <CommonSafeAreaView>
      {isFocused ? (
        <ActivityIndicatorComponent visible={playerIdLoading} />
      ) : null}
      <FlatList
        data={selectedList}
        renderItem={renderInviteItem}
        extraData={rerenderFlag}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        contentContainerStyle={styles.playerList}
        ListEmptyComponent={
          !loading && (
            <EmptyListComponent text={'Labels.brackets.noSelectedToShowYet'} />
          )
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
      <View style={friendListStyles.continueButtonWrapper}>
        <Button
          width={Percentages.hundred}
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          style={[
            { height: rh(Spacing.large2) },
            isDisabled && { opacity: Opacity.opacity5 },
          ]}
          onPress={() => saveInviteItems()}
          titleStyle={friendListStyles.textColor}
          disabled={isDisabled}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default InviteSelected;
