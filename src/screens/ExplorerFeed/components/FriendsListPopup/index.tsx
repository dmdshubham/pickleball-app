import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { FriendsListPopupProps } from './types';
import { ProfileImages } from '../../../../data/DummyDataList';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { Labels } from '@constants/labels';
import RenderFriendsPlayList from './RenderFriendsPlayList';
import { FirendsWantToPlayList } from '@screens/ExplorerFeed/FriendsFeed/filterFriendsData';
import { useTranslation } from 'react-i18next';

const FriendListPopup = ({ handleClose }: FriendsListPopupProps) => {
  const { t } = useTranslation();
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <ProfileCircleHeader
            ProfileImages={ProfileImages}
            title={t('Labels.exploreScreen.People')}
            subTitle={t('Labels.exploreScreen.WantToPlay')}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={FirendsWantToPlayList}
            renderItem={({ item }) => RenderFriendsPlayList({ item })}
            keyExtractor={({ index }) => index + ''}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default FriendListPopup;
