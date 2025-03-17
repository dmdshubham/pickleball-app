import React, { useState } from 'react';
import { FlatList } from 'react-native';
import globalStyles from '@styles/globalStyles';

import { FriendsListData } from '../../../data/DummyDataList';
import ProfileStatusCard from '@components/ProfileStatusCard';

const LookingToPlay = () => {

  return (
    <FlatList
      style={globalStyles.marginTop16}
      data={FriendsListData ?? []}
      renderItem={({ item }) => <ProfileStatusCard item={item} />}
      keyExtractor={({ index }) => index + ''}
    />
  );
};
export default LookingToPlay;
