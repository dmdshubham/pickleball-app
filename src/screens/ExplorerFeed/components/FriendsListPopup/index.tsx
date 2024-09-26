import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { friendsListPopupProps } from './types';
import { ProfileImages } from '../../../../data/DummyDataList';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { Labels } from '@constants/labels';
import RenderFriendsPlayList from './RenderFriendsPlayList';
import { FirendsWantToPlayList } from '@screens/ExplorerFeed/FriendsFeed/filterFriendsData';

const FriendListPopup = ({ handleClose }: friendsListPopupProps) => {
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <ProfileCircleHeader
            ProfileImages={ProfileImages}
            title={Labels.exploreScreen.People}
            subTitle={Labels.exploreScreen.WantToPlay}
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
