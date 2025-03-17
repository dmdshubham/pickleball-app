import React, { useState } from 'react';
import { View } from 'react-native';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';

import { FlatList } from 'react-native-gesture-handler';
import { FriendsListData } from '../../../data/DummyDataList';
import ProfileStatusCard from '@components/ProfileStatusCard';

const LookingToPlay = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();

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
