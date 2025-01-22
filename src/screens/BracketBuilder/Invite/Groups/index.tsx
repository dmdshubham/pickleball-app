import { InviteGroupList, ProfileImages } from '../../../../data/DummyDataList';
import React, { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import GroupSelector from '@screens/GameInvite/components/GroupSelector';
import { styles } from './style';
import Button from '@components/Button';
import { ButtonRole, Color } from '@constants/common';
import { t } from 'i18next';

const InviteGroups = () => {
  const [inviteGroupList, setInviteGroupList] = useState(InviteGroupList);
  const [selectedGroups, setSelectedGroups] = useState([]);

  const onGroupSelect = group => {
    if (selectedGroups.indexOf(group.groupId) != -1) {
      setSelectedGroups(selectedGroups.filter(id => id !== group.groupId));
    } else {
      setSelectedGroups([...selectedGroups, group.groupId]);
    }
  };

  const renderGroups = ({
    item,
    index,
  }: {
    item: GroupProps;
    index: number;
  }) => {
    return (
      <GroupSelector
        groupProfileImages={ProfileImages}
        groupName={item.groupName}
        onSelect={() => onGroupSelect(item)}
      />
    );
  };

  return (
    <View style={styles.friendsContainer}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={inviteGroupList}
        extraData={inviteGroupList}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={true}
        renderItem={renderGroups}
        contentContainerStyle={styles.playerList}
      />
      <Button
        onPress={() => {}}
        color={Color.arcticLime}
        role={ButtonRole.primary}
        title={t('Labels.brackets.sendInvites')}
      />
    </View>
  );
};

export default InviteGroups;
