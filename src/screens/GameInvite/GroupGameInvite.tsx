import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import { InviteGroupList, ProfileImages } from '../../data/DummyDataList';
import GroupSelector from './components/GroupSelector';
import { GroupGameInviteProps, GroupProps } from './types';

const GroupGameInvite = ({ onGroupSelect, userGroups } : GroupGameInviteProps) => {
  const [inviteGroupList, setInviteGroupList] = useState(userGroups)
  const renderGroups = ({ item, index } : {item: GroupProps, index: number}) => {
    return (
      <GroupSelector 
        groupProfileImages={ProfileImages}
        groupName={item.group_name}
        onSelect={()=>onGroupSelect(item.id)}
    />
    )
  }

  return (
    <View style={styles.friendsContainer}>
      <FlatList
        data={inviteGroupList}
        extraData={inviteGroupList}
        keyExtractor={(item, index)=> index.toString()}
        scrollEnabled={false}
        renderItem={renderGroups}
        contentContainerStyle={styles.playerList}
      />
    </View>
  );
};

export default GroupGameInvite;
