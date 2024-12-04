import React from 'react';
import { View, FlatList } from 'react-native';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { FriendsListPopupProps } from './types';
import { ProfileImages } from '../../../../data/DummyDataList';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import RenderFriendsPlayList from './RenderFriendsPlayList';
import { useTranslation } from 'react-i18next';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { changeApiFriendsGameObj } from '../../../../models/friendsGameModel';
import { navigate } from '@utils/navUtils';
import { GAME_INFO, GROUP_CHANNEL } from '@constants/screens';
import { changeApiGameObj } from '../../../../models/gameModel';

const FriendListPopup = ({ handleClose }: FriendsListPopupProps) => {
  const { t } = useTranslation();
  const { friendsLookingToPlayData } = useFriendsPlay();
  const openGameInfo = item => {
    handleClose();
    navigate(GAME_INFO, {
      gameDetails: changeApiGameObj(item.game),
      isGameRequest: false,
    });
  };
  const openGameChat = item => {
    handleClose();
    navigate(GROUP_CHANNEL, {
      channelUrl: item?.game?.channel_url,
    });
  };

  const getFriendsProfileImages = () => {
    console.log(">>friendsLookingToPlayData",friendsLookingToPlayData.data)
    let prifilePics = []
    if(friendsLookingToPlayData?.data?.length){
      prifilePics = friendsLookingToPlayData?.data.map(friendsGameObj => friendsGameObj.friends[0].profile_image)
    }
    console.log(">>>prifilePics",prifilePics)
    return prifilePics
  }
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={globalStyles.modalView}>
          <ProfileCircleHeader
            ProfileImages={getFriendsProfileImages()}
            title={t('Labels.exploreScreen.friends')}
            subTitle={t('Labels.exploreScreen.WantToPlay')}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={friendsLookingToPlayData.data ?? []}
            renderItem={({ item }) => (
              <RenderFriendsPlayList
                item={changeApiFriendsGameObj(item)}
                openGameInfo={() => openGameInfo(item)}
                openGameChat={() => openGameChat(item)}
              />
            )}
            keyExtractor={({ index }) => index + ''}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default FriendListPopup;
