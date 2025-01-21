import Button from '@components/Button';
import { ButtonRole, Color, Length } from '@constants/common';
import { useGetUserGroups } from '@redux/hooks/useGetUserGroups';
import GroupGameInvite from '@screens/GameInvite/GroupGameInvite';
import { t } from 'i18next';
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { gameId } from '../../../../data/DummyDataList';

const InviteGroups = () => {
  const [selectedGroups, setSelectedGroups] = useState<number[]>([]);
  const { userGroupData, getUserGroups } = useGetUserGroups();
  const { pickupGameInviteGroups } = useGameInvite();

  useEffect(() => {
    getUserGroups();
  }, []);

  const onGroupSelect = (groupId: number) => {
    if (selectedGroups.indexOf(groupId) !== -1) {
      setSelectedGroups(selectedGroups.filter(id => id !== groupId));
    } else {
      setSelectedGroups([...selectedGroups, groupId]);
    }
  };
  const handleSendInvite = () => {
    pickupGameInviteGroups({ gameId, group_id: selectedGroups });
  };

  const isButtonDisabled = useMemo(() => {
    return selectedGroups.length === Length.length0;
  }, [selectedGroups.length, Length.length0]);

  return (
    <View style={styles.friendsContainer}>
      <GroupGameInvite
        onGroupSelect={onGroupSelect}
        userGroups={userGroupData ?? []}
      />
      <View style={styles.buttonContainer}>
        <Button
          onPress={handleSendInvite}
          color={Color.arcticLime}
          role={isButtonDisabled ? ButtonRole.default : ButtonRole.primary}
          disabled={isButtonDisabled}
          title={t('Labels.brackets.sendInvites')}
        />
      </View>
    </View>
  );
};

export default InviteGroups;
