import React from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { FriendsListPopupProps } from '../FriendsListPopup/types';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import RenderFriendsPlayingList from './RenderFriendsPlayingList';
import { useTranslation } from 'react-i18next';

const PlayingFriendListPopup = ({
  handleClose,
  headerTitle,
  headerSubTitle,
  friendsPlayingList,
  handleRedirection,
  profileImages,
}: FriendsListPopupProps) => {
  const { t } = useTranslation();
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <ProfileCircleHeader
            ProfileImages={profileImages}
            title={
              headerTitle ? headerTitle : t('Labels.exploreScreen.friends')
            }
            subTitle={
              headerSubTitle
                ? headerSubTitle
                : t('Labels.exploreScreen.IsPlaying')
            }
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={friendsPlayingList}
            renderItem={({ item }) =>
              RenderFriendsPlayingList({ item, handleRedirection })
            }
            keyExtractor={({ index }) => index + ''}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default PlayingFriendListPopup;
