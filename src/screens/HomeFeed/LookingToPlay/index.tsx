import React, { useState } from 'react';
import { FlatList } from 'react-native';
import globalStyles from '@styles/globalStyles';

import { FriendsListData } from '../../../data/DummyDataList';
import ProfileStatusCard from '@components/ProfileStatusCard';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import CustomSearch from '@components/CustomSearch';

const LookingToPlay = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [isListView, setIsListView] = useState<boolean>(false);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();

  return (
    <>
     <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={setIsVisibleGamesNear}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={setIsListView}
        isListOrMapView={isListView}
      />
      <FlatList
        style={globalStyles.marginTop16}
        data={FriendsListData ?? []}
        renderItem={({ item }) => <ProfileStatusCard item={item} />}
        keyExtractor={({ index }) => index + ''}
      />
    </>
  );
};
export default LookingToPlay;
