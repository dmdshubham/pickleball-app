import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import GroupSelector from './components/GroupSelector';
import { GroupGameInviteProps, GroupProps } from './types';

const GroupGameInvite = ({
  onGroupSelect,
  userGroups,
}: GroupGameInviteProps) => {
  const [inviteGroupList, setInviteGroupList] = useState(userGroups ?? []);

  useEffect(() => {
    setInviteGroupList(userGroups);
  }, [userGroups]);

  const renderGroups = ({
    item,
    index,
  }: {
    item: GroupProps;
    index: number;
  }) => {
    return (
      <GroupSelector
        groupProfileImages={[item.group_image]}
        groupName={item.group_name}
        onSelect={() => onGroupSelect(item.id)}
      />
    );
  };

  return (
    <View style={styles.friendsContainer}>
      <FlatList
        data={inviteGroupList}
        extraData={inviteGroupList}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={renderGroups}
        contentContainerStyle={styles.playerList}
      />
    </View>
  );
};

export default GroupGameInvite;
