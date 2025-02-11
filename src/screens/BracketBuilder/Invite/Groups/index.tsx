import Button from '@components/Button';
import { ButtonRole, Color, CountInt, Length } from '@constants/common';
import { useGetUserGroups } from '@redux/hooks/useGetUserGroups';
import GroupGameInvite from '@screens/GameInvite/GroupGameInvite';
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useIsFocused } from '@react-navigation/native';
import { GroupsState } from '../types';
import { Status } from '@enums/ENUM';
import { INVITE_SUCCESS } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { useDispatch } from 'react-redux';
import { resetPickupGameInviteData } from '@redux/reducers/inviteToGameSlice';

const InviteGroups = ({
  route,
}: {
  route: { params: { userId: number; gameId: string; gameDayId: string } };
}) => {
  const isFocus = useIsFocused();
  const { gameId, gameDayId } = route.params;

  const [selectedGroups, setSelectedGroups] = useState<number[]>([]);
  const dispatch = useDispatch();
  const [groupData, setGroupData] = useState<GroupsState>({ groups: [] });
  const { userGroupData, getUserGroups, loading } = useGetUserGroups();
  const { pickupGameInviteGroups, pickupGameInviteData } = useGameInvite();
  const isFocused = useIsFocused();

  useEffect(() => {
    getUserGroups();
  }, [isFocus]);

  useEffect(() => {
    setGroupData(userGroupData);
  }, [userGroupData]);

  const onGroupSelect = (groupId: number) => {
    if (selectedGroups.indexOf(groupId) !== -CountInt.count1) {
      setSelectedGroups(selectedGroups.filter(id => id !== groupId));
    } else {
      setSelectedGroups([...selectedGroups, groupId]);
    }
  };
  const handleSendInvite = () => {
    pickupGameInviteGroups({
      gameId,
      group_id: selectedGroups,
      gameDayId: gameDayId,
    });
  };

  const isButtonDisabled = useMemo(() => {
    return selectedGroups.length === Length.length0;
  }, [selectedGroups.length, Length.length0]);

  const invite = useMemo(() => {
    return userGroupData.filter(item => selectedGroups.includes(item.id));
  }, [userGroupData, selectedGroups]);

  useEffect(() => {
    if (pickupGameInviteData === Status.SUCCESS && isFocused) {
      navigate(INVITE_SUCCESS, {
        inviteMemberList: invite,
      });
    }
    return () => {
      dispatch(resetPickupGameInviteData());
    };
  }, [pickupGameInviteData, isFocused]);

  return (
    <View style={styles.friendsContainer}>
      {loading ? <ActivityIndicatorComponent visible={loading} /> : null}
      <GroupGameInvite
        onGroupSelect={onGroupSelect}
        userGroups={groupData ?? []}
      />
      <View style={styles.buttonContainer}>
        <Button
          onPress={handleSendInvite}
          color={Color.chineseBlack}
          role={isButtonDisabled ? ButtonRole.default : ButtonRole.primary}
          disabled={isButtonDisabled}
          title={'Labels.brackets.sendInvites'}
        />
      </View>
    </View>
  );
};

export default InviteGroups;
