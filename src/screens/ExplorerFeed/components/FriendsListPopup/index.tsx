import React from 'react';
import { View, FlatList } from 'react-native';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { FriendsListPopupProps } from './types';
import { ProfileImages } from '../../../../data/DummyDataList';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import RenderFriendsPlayList from './RenderFriendsPlayList';
import { FirendsWantToPlayList } from '@screens/ExplorerFeed/FriendsFeed/filterFriendsData';
import { useTranslation } from 'react-i18next';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';

const FriendListPopup = ({ handleClose }: FriendsListPopupProps) => {
  const { t } = useTranslation();
  const { friendsLookingToPlayData } = useFriendsPlay();
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={globalStyles.modalView}>
          <ProfileCircleHeader
            ProfileImages={ProfileImages}
            title={t('Labels.exploreScreen.friends')}
            subTitle={t('Labels.exploreScreen.WantToPlay')}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={FirendsWantToPlayList}
            renderItem={({ item }) => <RenderFriendsPlayList item={item} />}
            keyExtractor={({ index }) => index + ''}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default FriendListPopup;
