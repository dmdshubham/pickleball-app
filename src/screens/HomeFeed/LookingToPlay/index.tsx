import React, { useState } from 'react';
import { FlatList } from 'react-native';
import globalStyles from '@styles/globalStyles';

import { FriendsListData } from '../../../data/DummyDataList';
import ProfileStatusCard from '@components/ProfileStatusCard';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import CustomSearch from '@components/CustomSearch';
import ComingSoonModal from '@components/ComingSoonModal';

const LookingToPlay = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [isListView, setIsListView] = useState<boolean>(true);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false);

  const openUserDetails = () => {
    setIsComingSoonVisible(true)
  }
  return (
    <>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={() => {setIsComingSoonVisible(true)}}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={() => {setIsComingSoonVisible(true)}}
        isListView={isListView}
      />
      <FlatList
        style={globalStyles.marginTop16}
        data={FriendsListData ?? []}
        renderItem={({ item }) => 
          <ProfileStatusCard 
            item={item}
            onCardPress={openUserDetails}
          />}
        keyExtractor={({ index }) => index + ''}
      />
       <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </>
  );
};
export default LookingToPlay;
