import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import { InviteGroupList, ProfileImages } from '../../data/DummyDataList';
import GroupSelector from './components/GroupSelector';
import { GroupProps } from './types';

const GroupGameInvite = ({ }) => {
  const [inviteGroupList, setInviteGroupList] = useState(InviteGroupList)
 
  const selectGroup = () => {
    // Manage selected groupIds
  }
  const renderGroups = ({ item, index } : {item: GroupProps, index: number}) => {
    return (
      <GroupSelector 
        groupProfileImages={ProfileImages}
        groupName={item.groupName}
        onSelect={selectGroup}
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
